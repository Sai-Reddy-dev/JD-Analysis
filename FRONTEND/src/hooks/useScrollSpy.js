// hooks/useScrollSpy.js
// -------------------------------------------------------------
// Tracks which section is currently in view while the user scrolls.
// Returns the id of the active section. Used by the dashboard nav
// tabs to highlight the section the user is reading.
//
// Uses IntersectionObserver for performance (no scroll listeners
// that run on every pixel). Falls back to the first section.
// -------------------------------------------------------------

import { useEffect, useState } from 'react'

export function useScrollSpy(sectionIds, options = {}) {
  const [activeId, setActiveId] = useState(sectionIds[0])

  useEffect(() => {
    if (!sectionIds.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry closest to the top that is intersecting.
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        // Trigger when a section's top crosses ~30% of the viewport.
        rootMargin: '-30% 0px -60% 0px',
        threshold: 0,
        ...options,
      },
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [sectionIds, options.rootMargin])

  return activeId
}
