import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Background music that never autoplays: nothing starts until `toggle()` is
 * called from a user action (the play button).
 *
 * - If `src` is provided, that audio file is looped.
 * - Otherwise a soft instrumental (tanpura-style drone + a slow pluck melody
 *   in a gentle pentatonic raag scale) is synthesised in the browser with the
 *   Web Audio API, so no audio file or licence is needed.
 */

interface Engine {
  start: () => Promise<void>
  stop: () => void
  dispose: () => void
}

type AudioCtor = typeof AudioContext

function createFileEngine(src: string): Engine {
  const audio = new Audio(src)
  audio.loop = true
  audio.volume = 0.5
  audio.preload = 'none'
  return {
    start: () => audio.play(),
    stop: () => audio.pause(),
    dispose: () => {
      audio.pause()
      audio.src = ''
    },
  }
}

function createSynthEngine(): Engine | null {
  const Ctor: AudioCtor | undefined =
    window.AudioContext ?? (window as unknown as { webkitAudioContext?: AudioCtor }).webkitAudioContext
  if (!Ctor) return null

  const ctx = new Ctor()
  const master = ctx.createGain()
  master.gain.value = 0
  master.connect(ctx.destination)

  // Soft echo for a spacious sound.
  const delay = ctx.createDelay(1)
  delay.delayTime.value = 0.42
  const feedback = ctx.createGain()
  feedback.gain.value = 0.38
  const wet = ctx.createGain()
  wet.gain.value = 0.4
  delay.connect(feedback)
  feedback.connect(delay)
  delay.connect(wet)
  wet.connect(master)

  const bus = ctx.createGain()
  bus.gain.value = 1
  bus.connect(master)
  bus.connect(delay)

  // Drone on Sa (C3) and Pa (G3).
  const droneNodes = [130.81, 196.0, 261.63].map((freq, i) => {
    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.value = freq
    const g = ctx.createGain()
    g.gain.value = i === 2 ? 0.012 : 0.03
    osc.connect(g)
    g.connect(bus)
    osc.start()
    return osc
  })

  // Gentle melody (semitones from Sa = C4), Bhoopali-like: S R G P D.
  const SA = 261.63
  const beat = 0.85
  const phrase: Array<[number | null, number]> = [
    [4, 1], [2, 1], [0, 1], [2, 1], [4, 2], [7, 1], [4, 1],
    [9, 2], [7, 2], [4, 1], [7, 1], [4, 1], [2, 1], [0, 3], [null, 1],
    [7, 1], [9, 1], [12, 2], [9, 1], [7, 1], [4, 2], [2, 1], [4, 1],
    [7, 1], [4, 1], [2, 1], [0, 2], [null, 2],
  ]

  let nextTime = 0
  let index = 0
  let timer: number | undefined

  const pluck = (semitone: number, when: number, length: number) => {
    const osc = ctx.createOscillator()
    osc.type = 'triangle'
    osc.frequency.value = SA * Math.pow(2, semitone / 12)
    const env = ctx.createGain()
    const peak = 0.11
    env.gain.setValueAtTime(0.0001, when)
    env.gain.exponentialRampToValueAtTime(peak, when + 0.03)
    env.gain.exponentialRampToValueAtTime(0.0001, when + Math.max(1.4, length * beat * 1.4))
    osc.connect(env)
    env.connect(bus)
    osc.start(when)
    osc.stop(when + length * beat * 1.4 + 0.5)
  }

  const schedule = () => {
    while (nextTime < ctx.currentTime + 1.2) {
      const [note, beats] = phrase[index % phrase.length]
      if (note !== null) pluck(note, nextTime, beats)
      nextTime += beats * beat
      index += 1
    }
  }

  return {
    start: async () => {
      await ctx.resume()
      const now = ctx.currentTime
      master.gain.cancelScheduledValues(now)
      master.gain.setValueAtTime(master.gain.value, now)
      master.gain.linearRampToValueAtTime(0.7, now + 1.5)
      nextTime = Math.max(nextTime, now + 0.1)
      schedule()
      window.clearInterval(timer)
      timer = window.setInterval(schedule, 300)
    },
    stop: () => {
      window.clearInterval(timer)
      const now = ctx.currentTime
      master.gain.cancelScheduledValues(now)
      master.gain.setValueAtTime(master.gain.value, now)
      master.gain.linearRampToValueAtTime(0, now + 0.4)
      window.setTimeout(() => {
        void ctx.suspend()
      }, 450)
    },
    dispose: () => {
      window.clearInterval(timer)
      droneNodes.forEach((o) => {
        try {
          o.stop()
        } catch {
          /* already stopped */
        }
      })
      void ctx.close()
    },
  }
}

export function useBackgroundMusic(src: string) {
  const [playing, setPlaying] = useState(false)
  const [unavailable, setUnavailable] = useState(false)
  const engineRef = useRef<Engine | null>(null)

  useEffect(() => {
    return () => {
      engineRef.current?.dispose()
      engineRef.current = null
    }
  }, [])

  const toggle = useCallback(async () => {
    try {
      if (playing) {
        engineRef.current?.stop()
        setPlaying(false)
        return
      }
      if (!engineRef.current) {
        engineRef.current = src ? createFileEngine(src) : createSynthEngine()
      }
      if (!engineRef.current) {
        setUnavailable(true)
        return
      }
      await engineRef.current.start()
      setPlaying(true)
    } catch {
      setUnavailable(true)
      setPlaying(false)
    }
  }, [playing, src])

  return { playing, toggle, unavailable }
}
