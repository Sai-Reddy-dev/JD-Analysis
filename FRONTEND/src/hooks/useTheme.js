// hooks/useTheme.js
// -------------------------------------------------------------
// Theme management with localStorage persistence.
// First visit: a random theme is picked and saved.
// Future visits: the saved theme is reused.
// The user can randomize again via the navbar button.
// -------------------------------------------------------------

import { useCallback, useEffect, useState } from 'react'
import { getTheme, getRandomThemeKey, THEMES_STORAGE_KEY } from '../utils/themes'

export function useTheme() {
  // On first visit there's no saved key, so pick a random one.
  const [themeKey, setThemeKey] = useState(() => {
    const saved = localStorage.getItem(THEMES_STORAGE_KEY)
    return saved || getRandomThemeKey()
  })

  const theme = getTheme(themeKey)

  // Apply theme colors to CSS variables + persist the key.
  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--primary', theme.primary)
    root.style.setProperty('--primary-light', theme.primaryLight)
    root.style.setProperty('--primary-dark', theme.primaryDark)
    root.style.setProperty('--accent', theme.accent)
    localStorage.setItem(THEMES_STORAGE_KEY, themeKey)
  }, [theme, themeKey])

  // Pick a new random theme (different from the current one when possible).
  const randomizeTheme = useCallback(() => {
    setThemeKey((current) => {
      let next = getRandomThemeKey()
      // Avoid repeating the same theme if there's more than one.
      if (next === current) {
        const keys = Object.keys(getThemeMap()).filter((k) => k !== current)
        if (keys.length > 0) next = keys[Math.floor(Math.random() * keys.length)]
      }
      return next
    })
  }, [])

  return { theme, themeKey, randomizeTheme }
}
