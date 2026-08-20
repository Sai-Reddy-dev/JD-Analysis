// hooks/useScrollPosition.js
// -------------------------------------------------------------
// Returns true once the user has scrolled past `threshold` pixels.
// Used by the Back-to-Top button so it only appears after scrolling.
// Uses a passive listener + rAF throttle for performance.
// -------------------------------------------------------------

import { useEffect, useState } from 'react'

export function useScrollPosition(threshold = 400) {
  const [pastThreshold, setPastThreshold] = useState(false)

  useEffect(() => {
    let frame = null

    const update = () => {
      frame = null
      setPastThreshold(window.scrollY > threshold)
    }

    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [threshold])

  return pastThreshold
}
