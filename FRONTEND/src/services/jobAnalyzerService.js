// services/jobAnalyzerService.js
// -------------------------------------------------------------
// The ONLY layer that communicates with the backend. React
// components and hooks never call fetch() directly — they go
// through this service.
//
// Today every function SIMULATES the backend so the app works with
// no server. When the real backend is ready, replace the simulated
// bodies with real fetch() calls (signaled by isBackendConfigured).
// The function signatures and return shapes stay the same, so no
// component changes are needed.
//
// Every function accepts an AbortSignal for cancellation support.
// -------------------------------------------------------------

import { API_CONFIG, isBackendConfigured } from '../config/apiConfig'
import { normalizeAnalysis } from '../models/analysisModel'
import { ApiError, ERROR_TYPES, toApiError } from '../utils/apiError'

// Helper: reject if the signal is already aborted.
function checkSignal(signal) {
  if (signal?.aborted) {
    throw new ApiError(ERROR_TYPES.CANCELLED)
  }
}

async function parseErrorResponse(response) {
  try {
    const contentType = response.headers.get('content-type') || ''

    if (contentType.includes('application/json')) {
      const data = await response.json()
      if (typeof data === 'string') return data
      if (data && typeof data === 'object') {
        return data.message || data.error || data.detail || data.errorMessage || JSON.stringify(data)
      }
    }

    const text = await response.text()
    return text || null
  } catch {
    return null
  }
}

// -----------------------------------------------------------
// analyzeJobDescription(input, signal)
// -----------------------------------------------------------
// Send a job description (file or text) to the backend for AI
// analysis. Returns a normalized analysis object.
// -----------------------------------------------------------
export async function analyzeJobDescription(input, signal) {
  checkSignal(signal)

  if (!isBackendConfigured) {
    throw new ApiError(ERROR_TYPES.NETWORK, { original: new Error('No API base URL configured') })
  }

  try {
    const headers = {}
    let body

    if (input.inputType === 'file' && input.file) {
      const formData = new FormData()
      formData.append('file', input.file)
      body = formData
    } else {
      const text = input.text?.trim()
      if (!text) {
        throw new ApiError(ERROR_TYPES.UNKNOWN, { original: new Error('No text provided') })
      }

      body = JSON.stringify({ text })
      headers['Content-Type'] = 'application/json'
    }

    const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ANALYZE_ENDPOINT}`, {
      method: 'POST',
      headers,
      body,
      signal,
    })

    if (!response.ok) {
      const backendMessage = await parseErrorResponse(response)
      const apiError = new ApiError(ERROR_TYPES.SERVER, {
        status: response.status,
        original: backendMessage || `Request failed with status ${response.status}`,
      })
      apiError.userMessage = backendMessage || apiError.userMessage
      throw apiError
    }

    const payload = await response.json()
    if (!payload?.success || !payload?.analysis) {
      throw new ApiError(ERROR_TYPES.INVALID_RESPONSE, { original: payload })
    }

    const normalizedPayload = {
      ...payload.analysis,
      metadata: {
        ...(payload.analysis.metadata || {}),
        ...(payload.metadata || {}),
        documentType: payload.analysis.metadata?.documentType ?? payload.metadata?.documentType ?? input.inputType ?? 'text',
        filename: payload.analysis.metadata?.filename ?? payload.metadata?.filename ?? (input.inputType === 'file' ? input.file?.name ?? null : null),
      },
    }

    return normalizeAnalysis(normalizedPayload)
  } catch (error) {
    throw toApiError(error)
  }
}

// -----------------------------------------------------------
// healthCheck(signal)
// -----------------------------------------------------------
// Ping the backend to see if it's reachable. Returns:
//   { status: 'online', version: '1.0.0' }
// Throws ApiError on failure.
//
// Future real implementation:
//   const res = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.HEALTH_ENDPOINT}`, { signal })
//   if (!res.ok) throw new ApiError(ERROR_TYPES.SERVER, { status: res.status })
//   return res.json()
// -----------------------------------------------------------
export async function healthCheck(signal) {
  // When no backend is configured, report "online" so the indicator
  // shows green in simulated mode.
  if (!isBackendConfigured) {
    await delay(300)
    checkSignal(signal)
    return { status: 'online', version: 'simulated' }
  }

  try {
    const res = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.HEALTH_ENDPOINT}`, { signal })
    if (!res.ok) {
      throw new ApiError(ERROR_TYPES.SERVER, { status: res.status })
    }
    return res.json()
  } catch (error) {
    throw toApiError(error)
  }
}

// -----------------------------------------------------------
// cancelAnalysis(signal)
// -----------------------------------------------------------
// Abort an in-flight analysis. The caller passes the AbortController
// whose signal was given to analyzeJobDescription. This is a thin
// wrapper around AbortController.abort() so cancellation logic has
// a single home in the service layer.
// -----------------------------------------------------------
export function cancelAnalysis(controller) {
  if (controller && !controller.signal.aborted) {
    controller.abort()
  }
}

// Create a fresh AbortController for a new analysis request. Hooks
// use this so each request gets its own cancellable signal.
export function createAnalysisController() {
  return new AbortController()
}
