// hooks/useCancelableRequest.js
// -------------------------------------------------------------
// Generic hook for any async request that should be cancellable.
// Creates an AbortController per call and aborts it on unmount or
// when a new call supersedes it. Used by useAnalysis and available
// for any future request hook.
// -------------------------------------------------------------

import { useCallback, useRef } from 'react'

export function useCancelableRequest() {
  const controllerRef = useRef(null)

  const run = useCallback(async (asyncFn, signal) => {
    // Abort any previous in-flight request.
    if (controllerRef.current && !controllerRef.current.signal.aborted) {
      controllerRef.current.abort()
    }
    const controller = new AbortController()
    controllerRef.current = controller

    try {
      return await asyncFn(signal ?? controller.signal)
    } finally {
      if (controllerRef.current === controller) {
        controllerRef.current = null
      }
    }
  }, [])

  const cancel = useCallback(() => {
    if (controllerRef.current && !controllerRef.current.signal.aborted) {
      controllerRef.current.abort()
    }
  }, [])

  return { run, cancel }
}
