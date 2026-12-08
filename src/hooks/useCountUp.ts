import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from './useReducedMotion'

const DURATION = 1200

function easeOutCubic(t: number): number {
  return 1 - (1 - t) ** 3
}

export function useCountUp(target: number, awal = target): number {
  const [shown, setShown] = useState(awal)
  const current = useRef(awal)
  const still = useReducedMotion()

  useEffect(() => {
    const from = current.current

    if (still || from === target) {
      current.current = target
      setShown(target)
      return
    }

    let frame = 0
    const start = performance.now()

    const step = (now: number): void => {
      const t = Math.min((now - start) / DURATION, 1)
      const v = t < 1 ? Math.round(from + (target - from) * easeOutCubic(t)) : target
      current.current = v
      setShown(v)
      if (t < 1) frame = requestAnimationFrame(step)
    }

    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [target, still])

  return still ? target : shown
}
