// hooks/useCopy.js
// -------------------------------------------------------------
// Wraps clipboard copy with a toast notification. Returns a single
// `copy` function so every Copy button / export action behaves the
// same way without duplicating try/catch + toast logic.
// -------------------------------------------------------------

import { useCallback } from 'react'
import { copyToClipboard } from '../utils/clipboard'
import { useToast } from './useToast'

export function useCopy() {
  const toast = useToast()

  return useCallback(
    async (text, successMessage = 'Copied to clipboard') => {
      const ok = await copyToClipboard(text)
      if (ok) {
        toast.success(successMessage)
      } else {
        toast.error("Couldn't access the clipboard")
      }
      return ok
    },
    [toast],
  )
}
