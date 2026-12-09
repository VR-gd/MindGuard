//
//   press  -> OK
//   long press   -> HELP
//   accelero + impact  -> FALL
//   Every second -> "P,<signal dBm>,<chip temperature C>"
//
//library manager: M5Unified, AdaFruit NeoPixel
#include <M5Unified.h>
#include <Adafruit_NeoPixel.h>
#include <BLE.h>  // needs ESP32 board package 4.0 or newer
#include <esp_gap_ble_api.h>



// These must match website/src/monitor/protocol.js
#define DEVICE_NAME  "ZenTag"
#define SERVICE_UUID "7a0e0001-5b1d-4c8e-9f3a-2d6c1e4b8a10"
#define EVENT_UUID   "7a0e0002-5b1d-4c8e-9f3a-2d6c1e4b8a10"

// Fall detection: near weightlessness, then a hit shortly afterwards.
const float FREE_FALL_G = 0.4f;
const float IMPACT_G = 2.0f;
const uint32_t IMPACT_WINDOW_MS = 1000;
const uint32_t FALL_COOLDOWN_MS = 3000;

const uint32_t HEARTBEAT_MS = 1000;
const uint32_t ICON_MS = 2000;

Adafruit_NeoPixel leds(25, 27, NEO_GRB + NEO_KHZ800);

BLECharacteristic eventChar;
volatile bool connected = false;
volatile int rssi = 0;  // 0 = not measured yet
esp_bd_addr_t peer;

// Alerts wait here until the laptop is listening, so none are overwritten.
const int QUEUE_SIZE = 8;
const char *queued[QUEUE_SIZE];
int queueHead = 0, queueCount = 0;

// 5x5 icons, one row per byte, leftmost LED is bit 4.
const uint8_t ICON_FALL[5] = {0b11111, 0b10000, 0b11110, 0b10000, 0b10000};
const uint8_t ICON_HELP[5] = {0b10001, 0b10001, 0b11111, 0b10001, 0b10001};
const uint8_t ICON_OK[5]   = {0b00000, 0b00001, 0b00010, 0b10100, 0b01000};
const uint8_t ICON_DOT[5]  = {0b00000, 0b00000, 0b00100, 0b00000, 0b00000};

const uint8_t *icon = nullptr;
uint32_t iconColor = 0;
uint32_t iconUntil = 0;

void draw(const uint8_t *rows, uint32_t color) {
  leds.clear();
  for (int y = 0; y < 5; y++)
    for (int x = 0; x < 5; x++)
      if (rows[y] & (1 << (4 - x))) leds.setPixelColor(y * 5 + x, color);
  leds.show();
}

void raiseAlert(const char *name, const uint8_t *rows, uint32_t color) {
  if (queueCount == QUEUE_SIZE) {  // full: drop the oldest
    queueHead = (queueHead + 1) % QUEUE_SIZE;
    queueCount--;
  }
  queued[(queueHead + queueCount) % QUEUE_SIZE] = name;
  queueCount++;

  icon = rows;
  iconColor = color;
  iconUntil = millis() + ICON_MS;
  Serial.println(name);
}

void send(const char *text) {
  eventChar.notify((const uint8_t *)text, strlen(text));
}

// Signal strength arrives as a raw Bluetooth event: (event id, event data).
int onGapEvent(void *event, void *data) {
  if (*(esp_gap_ble_cb_event_t *)event == ESP_GAP_BLE_READ_RSSI_COMPLETE_EVT) {
    auto *param = (esp_ble_gap_cb_param_t *)data;
    if (param->read_rssi_cmpl.status == ESP_BT_STATUS_SUCCESS) rssi = param->read_rssi_cmpl.rssi;
  }
  return 0;
}

void startBluetooth() {
  if (!BLE.begin(DEVICE_NAME)) {
    Serial.println("Bluetooth failed to start");
    return;
  }
  BLE.setCustomGapHandler(onGapEvent);

  BLEServer server = BLE.createServer();
  server.onConnect([](BLEServer &, const BLEConnInfo &conn) {
    conn.getAddress().toEspBdAddr(peer);
    rssi = 0;
    connected = true;
  });
  server.onDisconnect([](BLEServer &, const BLEConnInfo &, uint8_t) {
    connected = false;
    BLE.startAdvertising();
  });

  BLEService service = server.createService(BLEUUID(SERVICE_UUID));
  eventChar = service.createCharacteristic(
    BLEUUID(EVENT_UUID), BLEProperty::Read | BLEProperty::Notify, BLEPermission::ReadOpen);
  if (!server.start()) Serial.println("Bluetooth server failed to start");

  BLEAdvertising advertising = BLE.getAdvertising();
  advertising.addServiceUUID(BLEUUID(SERVICE_UUID));
  advertising.setName(DEVICE_NAME);
  advertising.setScanResponse(true);
  if (!advertising.start()) Serial.println("Bluetooth advertising failed to start");
}

void checkFall() {
  static uint32_t freeFallAt = 0, lastFallAt = 0;
  static bool falling = false;

  float x, y, z;
  if (!M5.Imu.getAccel(&x, &y, &z)) return;
  float g = sqrtf(x * x + y * y + z * z);
  uint32_t now = millis();

  if (g < FREE_FALL_G) {
    falling = true;
    freeFallAt = now;
  } else if (falling && now - freeFallAt > IMPACT_WINDOW_MS) {
    falling = false;
  } else if (falling && g > IMPACT_G) {
    falling = false;
    if (lastFallAt == 0 || now - lastFallAt > FALL_COOLDOWN_MS) {
      lastFallAt = now;
      raiseAlert("FALL", ICON_FALL, leds.Color(255, 0, 0));
    }
  }
}

void setup() {
  auto cfg = M5.config();
  M5.begin(cfg);
  Serial.begin(115200);
  M5.BtnA.setHoldThresh(1000);

  leds.begin();
  leds.setBrightness(20);  // keep low: bright LEDs overheat the Atom and skew the temperature

  if (!M5.Imu.isEnabled()) Serial.println("Motion sensor not found: FALL and TEMP will not work");

  startBluetooth();
}

void loop() {
  M5.update();
  uint32_t now = millis();

  if (M5.BtnA.wasHold()) raiseAlert("HELP", ICON_HELP, leds.Color(255, 120, 0));
  else if (M5.BtnA.wasClicked()) raiseAlert("OK", ICON_OK, leds.Color(0, 255, 0));
  checkFall();

  static uint32_t lastBeat = 0;
  if (connected && eventChar.getSubscribedCount() > 0) {
    if (queueCount > 0) {
      send(queued[queueHead]);
      queueHead = (queueHead + 1) % QUEUE_SIZE;
      queueCount--;
    } else if (now - lastBeat >= HEARTBEAT_MS) {
      lastBeat = now;
      esp_ble_gap_read_rssi(peer);  // result is used by the next heartbeat

      float temp;
      char message[21];  // 20 characters is the safe Bluetooth message size
      if (M5.Imu.getTemp(&temp)) snprintf(message, sizeof(message), "P,%d,%.1f", rssi, temp);
      else snprintf(message, sizeof(message), "P,%d,", rssi);
      send(message);
    }
  }

  // LEDs: alert icon, otherwise green dot (connected) or blinking blue dot (waiting).
  static uint32_t lastDraw = 0;
  if (now - lastDraw >= 100) {
    lastDraw = now;
    if (icon && (int32_t)(iconUntil - now) > 0) draw(icon, iconColor);
    else if (connected) draw(ICON_DOT, leds.Color(0, 255, 0));
    else draw(ICON_DOT, (now / 500) % 2 ? leds.Color(0, 0, 255) : 0);
  }

  delay(10);
}
