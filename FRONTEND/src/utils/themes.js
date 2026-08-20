// utils/themes.js
// -------------------------------------------------------------
// Central place that defines every color theme the app can use.
// Keeping themes here (instead of inside components) means we can
// add or rename a theme in ONE file and the whole app updates.
//
// Each theme exposes the same set of keys (primary, primaryLight,
// primaryDark, accent) so the rest of the code can rely on a stable
// shape. If you add a new theme, copy this shape exactly.
// -------------------------------------------------------------

// localStorage key for the persisted theme.
export const THEMES_STORAGE_KEY = 'ai-jda:theme'

// A theme is just an object with four color values.
export const themes = {
  blue: {
    name: 'Blue',
    primary: '#2563eb',
    primaryLight: '#60a5fa',
    primaryDark: '#1e40af',
    accent: '#0ea5e9',
  },
  emerald: {
    name: 'Emerald',
    primary: '#059669',
    primaryLight: '#34d399',
    primaryDark: '#047857',
    accent: '#14b8a6',
  },
  orange: {
    name: 'Orange',
    primary: '#ea580c',
    primaryLight: '#fb923c',
    primaryDark: '#c2410c',
    accent: '#f59e0b',
  },
  teal: {
    name: 'Teal',
    primary: '#0d9488',
    primaryLight: '#2dd4bf',
    primaryDark: '#0f766e',
    accent: '#06b6d4',
  },
  rose: {
    name: 'Rose',
    primary: '#e11d48',
    primaryLight: '#fb7185',
    primaryDark: '#9f1239',
    accent: '#f43f5e',
  },
}

// Return a single theme object by its key (e.g. getTheme('blue')).
// Falls back to the blue theme if the key does not exist, so the UI
// never crashes on a missing theme.
export function getTheme(key) {
  return themes[key] ?? themes.blue
}

// Pick a random theme KEY (string). We return the key rather than the
// theme object so the caller can persist it and avoid repeats.
export function getRandomThemeKey() {
  const keys = Object.keys(themes)
  return keys[Math.floor(Math.random() * keys.length)]
}

// Convenience: the full map (used by useTheme to avoid repeats).
export function getThemeMap() {
  return themes
}
