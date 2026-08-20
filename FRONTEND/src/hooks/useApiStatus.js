// hooks/useApiStatus.js
// -------------------------------------------------------------
// Tracks the backend connection status. Polls the health endpoint
// periodically so the navbar indicator stays fresh.
//
// Status values: 'unknown' | 'checking' | 'online' | 'offline'
// -------------------------------------------------------------

import { useCallback, useEffect, useRef, useState } from 'react'
import { healthCheck } from '../services/jobAnalyzerService'
import { toApiError } from '../utils/apiError'

const POLL_INTERVAL = 30000 // 30s between health checks

export function useApiStatus() {
  const [status, setStatus] = useState('unknown')
  const timerRef = useRef(null)

  const check = useCallback(async () => {
    setStatus('checking')
    try {
      await healthCheck()
      setStatus('online')
    } catch (error) {
      // Don't toast on health-check failures — the indicator is enough.
      void toApiError(error)
      setStatus('offline')
    }
  }, [])

  useEffect(() => {
    check()
    timerRef.current = setInterval(check, POLL_INTERVAL)
    return () => clearInterval(timerRef.current)
  }, [check])

  return { status, recheck: check }
}
