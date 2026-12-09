import { useCallback, useEffect, useRef, useState } from 'react'
import {
  ALERTS,
  DEVICE_NAME,
  EVENT_UUID,
  LOST_AFTER_MS,
  SERVICE_UUID,
  parseMessage,
} from './protocol.js'

// Bluetooth connection, alarm sounds and alert history for one ZenTag.
export default function useZenTag() {
  const [status, setStatus] = useState('disconnected') // disconnected | connecting | connected | lost
  const [rssi, setRssi] = useState(null)
  const [temp, setTemp] = useState(null)
  const [history, setHistory] = useState([])
  const [active, setActive] = useState([]) // alerts not yet acknowledged
  const [error, setError] = useState('')

  const device = useRef(null)
  const characteristic = useRef(null)
  const audio = useRef(null)
  const soundEndsAt = useRef(0)
  const lastHeard = useRef(0)
  const lost = useRef(false)
  const nextId = useRef(0)

  // Sounds are queued one after another, so a new alert never cuts off or replaces another.
  const play = useCallback((type) => {
    const ctx = audio.current
    if (!ctx) return
    const [on, off, repeats] = ALERTS[type].beep
    let at = Math.max(ctx.currentTime, soundEndsAt.current)
    for (let i = 0; i < repeats; i++) {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'square'
      osc.frequency.value = 880
      gain.gain.value = 0.15
      osc.connect(gain).connect(ctx.destination)
      osc.start(at)
      osc.stop(at + on / 1000)
      at += (on + off) / 1000
    }
    soundEndsAt.current = at + 0.3
  }, [])

  const raise = useCallback(
    (type) => {
      const entry = { id: nextId.current++, type, time: new Date().toLocaleTimeString() }
      setHistory((list) => [entry, ...list].slice(0, 50))
      if (type !== 'OK') setActive((list) => (list.includes(type) ? list : [...list, type]))
      play(type)
    },
    [play],
  )

  const onData = useCallback(
    (event) => {
      const message = parseMessage(new TextDecoder().decode(event.target.value))
      if (!message) return
      lastHeard.current = Date.now()
      if (lost.current) {
        lost.current = false
        setStatus('connected')
        setActive((list) => list.filter((type) => type !== 'LOST'))
      }
      if (message.type === 'P') {
        setRssi(message.rssi)
        setTemp(message.temp)
      } else {
        raise(message.type)
      }
    },
    [raise],
  )

  const subscribe = useCallback(async () => {
    const target = device.current
    const server = await target.gatt.connect()
    if (device.current !== target) return target.gatt.disconnect() // cancelled while connecting
    const service = await server.getPrimaryService(SERVICE_UUID)
    const next = await service.getCharacteristic(EVENT_UUID)
    characteristic.current?.removeEventListener('characteristicvaluechanged', onData)
    next.addEventListener('characteristicvaluechanged', onData)
    characteristic.current = next
    await next.startNotifications()
    lastHeard.current = Date.now()
  }, [onData])

  const markLost = useCallback(() => {
    if (lost.current) return
    lost.current = true
    setStatus('lost')
    setRssi(null)
    raise('LOST')
  }, [raise])

  const disconnect = useCallback(() => {
    const current = device.current
    device.current = null // marks this as deliberate, so it does not count as LOST
    characteristic.current?.removeEventListener('characteristicvaluechanged', onData)
    characteristic.current = null // stops the LOST timer until the next connection is ready
    current?.gatt.disconnect()
    lost.current = false
    setStatus('disconnected')
    setRssi(null)
    setTemp(null)
    setActive([])
  }, [onData])

  const connect = useCallback(async () => {
    setError('')
    try {
      audio.current ??= new AudioContext() // browsers only allow sound after a click
      const chosen = await navigator.bluetooth.requestDevice({
        filters: [{ services: [SERVICE_UUID] }, { name: DEVICE_NAME }],
        optionalServices: [SERVICE_UUID],
      })
      setStatus('connecting')
      device.current = chosen
      chosen.ongattserverdisconnected = () => {
        if (device.current === chosen) markLost()
      }
      await subscribe()
      setStatus('connected')
    } catch (err) {
      if (err.name !== 'NotFoundError') setError(err.message) // NotFoundError = picker closed
      disconnect()
    }
  }, [subscribe, markLost, disconnect])

  // LOST check, repeating alarm and automatic reconnect.
  useEffect(() => {
    let reconnecting = false
    let tick = 0
    const timer = setInterval(async () => {
      if (!device.current || !characteristic.current) return
      tick++
      if (Date.now() - lastHeard.current > LOST_AFTER_MS) markLost()
      if (!lost.current) return
      if (tick % 3 === 0) play('LOST')
      if (!device.current.gatt.connected && !reconnecting) {
        reconnecting = true
        try {
          await subscribe()
        } catch {
          // still out of range, try again on the next tick
        }
        reconnecting = false
      }
    }, 1000)
    return () => clearInterval(timer)
  }, [markLost, play, subscribe])

  useEffect(() => disconnect, [disconnect]) // leaving the page disconnects

  return {
    status,
    rssi,
    temp,
    history,
    active,
    error,
    connect,
    disconnect,
    raise,
    acknowledge: () => setActive([]),
  }
}
