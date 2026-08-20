// hooks/useAnalysis.js
// -------------------------------------------------------------
// Owns the analysis lifecycle: start, progress, completion, and
// cancellation. This hook is the bridge between the UI and the
// service layer — components call `start(input)` / `cancel()` and
// read `state`; they never touch the service directly.
//
// Today the progress stages are simulated by ProcessingController.
// When the real backend is ready, the controller's simulated
// delays are replaced with the service call — the hook signature
// stays the same.
// -------------------------------------------------------------

import { useCallback, useEffect, useRef, useState } from 'react'
import { ProcessingController } from '../utils/pipeline'
import { analyzeJobDescription, cancelAnalysis, createAnalysisController } from '../services/jobAnalyzerService'
import { useToast } from './useToast'
import { toApiError } from '../utils/apiError'

export function useAnalysis() {
  const [state, setState] = useState(null)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const controllerRef = useRef(null)
  const abortRef = useRef(null)
  const toast = useToast()

  // One ProcessingController per hook instance. It owns the staged
  // progress UI; the hook owns the actual service call.
  if (!controllerRef.current) {
    controllerRef.current = new ProcessingController()
  }

  useEffect(() => {
    const unsubscribe = controllerRef.current.subscribe(setState)
    return unsubscribe
  }, [])

  // Start an analysis. `input` is the unified object from the Home
  // page: { inputType, file, text }.
  const start = useCallback(
    async (input) => {
      setError(null)
      setResult(null)

      // Create a fresh AbortController for this request.
      abortRef.current = createAnalysisController()

      // Start the staged progress UI (simulated steps today).
      controllerRef.current.start(input)

      try {
        // When the real backend is ready, this single call is all
        // that changes — the controller already drives the UI.
        const analysis = await analyzeJobDescription(input, abortRef.current.signal)
        setResult(analysis)
        controllerRef.current.complete()
      } catch (err) {
        const apiError = toApiError(err)
        if (apiError.type !== 'cancelled') {
          setError(apiError)
          toast.error(apiError.userMessage)
        }
        controllerRef.current.fail()
      }
    },
    [toast],
  )

  // Cancel the in-flight analysis.
  const cancel = useCallback(() => {
    cancelAnalysis(abortRef.current)
    controllerRef.current.cancel()
  }, [])

  // Reset back to idle (used after navigation).
  const reset = useCallback(() => {
    controllerRef.current.reset()
    setResult(null)
    setError(null)
  }, [])

  return { state, result, error, start, cancel, reset }
}
