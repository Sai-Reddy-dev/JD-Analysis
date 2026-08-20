// hooks/useLocalAnalysis.js
// -------------------------------------------------------------
// Persists the last analysis to localStorage and restores it on
// reload. The saved record stores the analysis, input type,
// filename, and timestamp — enough to show the previous dashboard
// without a backend round-trip.
//
// If nothing is saved, the hook does nothing (returns null).
// -------------------------------------------------------------

import { useCallback, useEffect, useState } from 'react'
import { normalizeAnalysis } from '../models/analysisModel'

const STORAGE_KEY = 'ai-jda:last-analysis'

// Shape of the saved record:
//   { analysis, inputType, filename, timestamp }

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return null
    return parsed
  } catch {
    return null
  }
}

export function useLocalAnalysis() {
  const [saved, setSaved] = useState(null)

  // Restore on mount.
  useEffect(() => {
    setSaved(loadSaved())
  }, [])

  // Save a new analysis record.
  const save = useCallback((analysis, inputType, filename) => {
    const record = {
      analysis: normalizeAnalysis(analysis),
      inputType,
      filename,
      timestamp: Date.now(),
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(record))
    setSaved(record)
  }, [])

  // Clear the saved analysis.
  const clear = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setSaved(null)
  }, [])

  return { saved, save, clear }
}
