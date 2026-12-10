import PageBanner from '../components/PageBanner.jsx'
import { useEffect, useRef, useState } from 'react'
import Card from '../components/Card.jsx'
import { ALERTS, signalBars } from '../monitor/protocol.js'
import useZenTag from '../monitor/useZenTag.js'

const STATUS_TEXT = {
  disconnected: 'Not connected',
  connecting: 'Connecting…',
  connected: 'Connected',
  lost: 'Lost, trying to reconnect',
}

const button = 'rounded-lg px-5 py-2.5 text-sm font-semibold'
const input = 'mt-1 w-full rounded-md border border-stone-300 px-3 py-2'

function loadNumber(key, fallback) {
  const saved = localStorage.getItem(key)
  return saved === null ? fallback : Number(saved)
}

export default function LiveMonitor() {
  const tag = useZenTag()
  const [limit, setLimit] = useState(() => loadNumber('zentag.limit', 30))
  const [offset, setOffset] = useState(() => loadNumber('zentag.offset', null))
  const [roomNow, setRoomNow] = useState('')
  const tooHot = useRef(false)

  const room = tag.temp === null || offset === null ? null : tag.temp + offset
  const supported = Boolean(navigator.bluetooth)
  const { raise } = tag

  // Raise TEMP once when the limit is crossed; re-arm after cooling by 0.5 degrees.
  useEffect(() => {
    if (room === null) {
      tooHot.current = false
      return
    }
    if (!tooHot.current && room > limit) {
      tooHot.current = true
      raise('TEMP')
    } else if (tooHot.current && room < limit - 0.5) {
      tooHot.current = false
    }
  }, [room, limit, raise])

  function calibrate(event) {
    event.preventDefault()
    const next = Number(roomNow) - tag.temp
    setOffset(next)
    localStorage.setItem('zentag.offset', String(next))
  }

  function changeLimit(value) {
    setLimit(value)
    localStorage.setItem('zentag.limit', String(value))
  }

  return (
    <>
      <PageBanner title="Live Monitor">
        Shows alerts from a ZenTag wearable over Bluetooth. Keep this page open while monitoring.
        This is a student prototype, not a certified safety or medical device.
      </PageBanner>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">

      {!supported && (
        <p className="mt-6 rounded-lg bg-amber-100 p-4 text-amber-900">
          This browser cannot use Bluetooth. Open this page in Chrome or Edge on a laptop.
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-4">
        {tag.status === 'disconnected' ? (
          <button
            type="button"
            disabled={!supported}
            onClick={tag.connect}
            className={`${button} bg-teal-700 text-white hover:bg-teal-800 disabled:opacity-50`}
          >
            Connect ZenTag
          </button>
        ) : (
          <button type="button" onClick={tag.disconnect} className={`${button} border border-teal-700 text-teal-700`}>
            Disconnect
          </button>
        )}
        <span role="status" className="font-medium text-stone-700">
          {STATUS_TEXT[tag.status]}
        </span>
      </div>
      {tag.error && <p className="mt-3 text-red-700">{tag.error}</p>}

      {tag.active.length > 0 && (
        <div role="alert" className="mt-6 space-y-2">
          {tag.active.map((type) => (
            <div key={type} className={`rounded-xl p-6 text-2xl font-bold ${ALERTS[type].style}`}>
              {ALERTS[type].label}
            </div>
          ))}
          <button type="button" onClick={tag.acknowledge} className={`${button} bg-stone-900 text-white`}>
            Acknowledge
          </button>
        </div>
      )}

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <Card title="Signal">
          <div className="flex h-24 items-end gap-1" aria-label={`${signalBars(tag.rssi)} of 9 bars`}>
            {Array.from({ length: 9 }, (_, i) => (
              <div
                key={i}
                style={{ height: `${((i + 1) / 9) * 100}%` }}
                className={`flex-1 rounded-sm ${i < signalBars(tag.rssi) ? 'bg-teal-600' : 'bg-stone-200'}`}
              />
            ))}
          </div>
          <p className="mt-2 text-sm">
            {tag.rssi === null ? 'No reading' : `${tag.rssi} dBm`}. A rough guide to distance only.
          </p>
        </Card>

        <Card title="Room temperature">
          <p className="text-4xl font-bold text-stone-900">{room === null ? 'N/A' : `${room.toFixed(1)} °C`}</p>
          <p className="mt-1 text-sm">
            Estimated from the ZenTag chip
            {tag.temp !== null && ` (chip reads ${tag.temp.toFixed(1)} °C)`}.
            {offset === null && ' Calibrate to turn on temperature alerts.'}
          </p>
          <form onSubmit={calibrate} className="mt-3 text-sm">
            <label>
              Room thermometer reads now (°C)
              <input
                type="number"
                step="0.1"
                required
                value={roomNow}
                onChange={(e) => setRoomNow(e.target.value)}
                className={input}
              />
            </label>
            <button
              type="submit"
              disabled={tag.temp === null}
              className={`${button} mt-2 border border-teal-700 text-teal-700 disabled:opacity-50`}
            >
              Calibrate
            </button>
          </form>
          <label className="mt-3 block text-sm">
            Alert above (°C)
            <input
              type="number"
              step="0.5"
              value={limit}
              onChange={(e) => changeLimit(Number(e.target.value))}
              className={input}
            />
          </label>
        </Card>

        <Card title="History">
          {tag.history.length === 0 ? (
            <p>No alerts yet.</p>
          ) : (
            <ul className="max-h-72 space-y-1 overflow-y-auto">
              {tag.history.map((entry) => (
                <li key={entry.id} className="flex justify-between gap-3">
                  <span>{ALERTS[entry.type].label}</span>
                  <span className="text-sm text-stone-400">{entry.time}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
      </div>
    </>
  )
}
