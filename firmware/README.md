# ZenTag (M5Stack ATOM Matrix) + MindGuard Live Monitor

## Flash the Atom (once)

1. Install Arduino IDE 2.
2. File > Preferences > Additional boards manager URLs:
   `https://espressif.github.io/arduino-esp32/package_esp32_index.json`
3. Boards Manager: install **esp32** by Espressif, version **4.0.0 or newer**.
4. Library Manager: install **M5Unified** and **Adafruit NeoPixel** (accept dependencies).
5. Open `zentag/zentag.ino`.
6. Plug in the Atom with a USB-C data cable. Pick the board **M5Stack-ATOM** and its port, and set Tools > Partition Scheme > **Huge APP**.
7. Upload.

After uploading, the IDE output should name `zentag.ino` and show a size of about 1.3 MB.

A blinking blue dot means the Atom is running and waiting for the laptop.

## Run the monitor

```
cd website
npm run dev
```

Open http://localhost:5173/monitor in Chrome or Edge, with Windows Bluetooth on.
Click **Connect ZenTag** and choose it in the browser's list (no need to pair in Windows settings).

## Demo checklist

| Do this | Expect |
|---|---|
| Connect | Green dot on the Atom, signal bars on the page |
| Short press | OK in the history, one chirp |
| Hold 1 second | HELP alarm |
| Drop 30 cm or more onto a cushion | FALL alarm |
| Calibrate, then set the limit below room temperature | TEMP alarm |
| Unplug the Atom | LOST alarm after about 9 s or sooner |

## Notes

- Room temperature is estimated from the chip. Let the Atom run for 10 to 15 minutes before calibrating,
  and calibrate again if the power source or enclosure changes.
- If FALL is too hard or too easy to trigger, change `FREE_FALL_G` and `IMPACT_G` in the sketch.
- The Atom needs USB power (for example a small power bank) to be carried around.
- Keep the monitor page open. Leaving it disconnects the ZenTag.
