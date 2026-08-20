// hooks/useCountUp.js
// -------------------------------------------------------------
// Animates a number from 0 (or a `from` value) to the target using
// requestAnimationFrame. Used by the statistics cards so numbers
// count up smoothly when they appear.
// Respects prefers-reduced-motion (returns the target instantly).
// -------------------------------------------------------------

import { useEffect, useRef, useState } from 'react'

export function useCountUp(target, duration = 900) {
  const [value, setValue] = useState(0)
  const frameRef = useRef(null)

  useEffect(() => {
    // Non-numeric targets (e.g. "2+ Years") can't animate — show as-is.
    if (typeof target !== 'number') {
      setValue(target)
      return
    }

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReduced) {
      setValue(target)
      return
    }

    const start = performance.now()
    const from = 0

    const tick = (now) => {
      const elapsed = now - start
      const progress = Math.min(1, elapsed / duration)
      // easeOutCubic for a natural deceleration.
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(from + (target - from) * eased))
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick)
      }
    }

    frameRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameRef.current)
  }, [target, duration])

  return value
}
