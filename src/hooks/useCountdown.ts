import { useEffect, useState } from 'react'

export interface CountdownValues {
  days: number
  hours: number
  minutes: number
  seconds: number
  isOver: boolean
}

function compute(targetMs: number): CountdownValues {
  const diff = Math.max(0, targetMs - Date.now())
  const totalSeconds = Math.floor(diff / 1000)
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    isOver: diff === 0,
  }
}

/**
 * Live countdown that ticks every second.
 * `target` must be an ISO string with an explicit offset (e.g. +05:30),
 * so the result is identical for every viewer regardless of device timezone.
 */
export function useCountdown(target: string): CountdownValues {
  const targetMs = new Date(target).getTime()
  const [values, setValues] = useState<CountdownValues>(() => compute(targetMs))

  useEffect(() => {
    setValues(compute(targetMs))
    const id = window.setInterval(() => setValues(compute(targetMs)), 1000)
    return () => window.clearInterval(id)
  }, [targetMs])

  return values
}
