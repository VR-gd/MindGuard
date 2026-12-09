// Must match firmware/zentag/zentag.ino
export const DEVICE_NAME = 'ZenTag'
export const SERVICE_UUID = '7a0e0001-5b1d-4c8e-9f3a-2d6c1e4b8a10'
export const EVENT_UUID = '7a0e0002-5b1d-4c8e-9f3a-2d6c1e4b8a10'

export const LOST_AFTER_MS = 9000

// Beep patterns as [on ms, off ms, repeats], copied from the micro:bit receiver.
export const ALERTS = {
  FALL: { label: 'Fall detected', beep: [200, 50, 12], style: 'bg-red-600 text-white' },
  HELP: { label: 'Help requested', beep: [100, 100, 3], style: 'bg-orange-500 text-white' },
  TEMP: { label: 'Room temperature high', beep: [300, 200, 2], style: 'bg-amber-300 text-stone-900' },
  LOST: { label: 'ZenTag lost', beep: [1000, 0, 1], style: 'bg-purple-700 text-white' },
  OK: { label: 'OK', beep: [100, 0, 1], style: 'bg-teal-700 text-white' },
}

export function parseMessage(text) {
  const [type, rssi, temp] = text.split(',')
  if (type === 'P') {
    return {
      type,
      rssi: Number(rssi) || null,
      temp: temp ? Number(temp) : null,
    }
  }
  return type in ALERTS && type !== 'LOST' ? { type } : null
}

// Same scale as the micro:bit bar graph: -95 dBm is 0 bars, -40 dBm is 9.
export function signalBars(rssi) {
  if (rssi === null) return 0
  const bars = Math.round(((rssi + 95) / 55) * 9)
  return Math.min(9, Math.max(0, bars))
}
