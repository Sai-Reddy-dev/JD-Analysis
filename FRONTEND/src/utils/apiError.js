// utils/apiError.js
// -------------------------------------------------------------
// A typed error class for API failures. Services throw ApiError so
// the UI can branch on `error.type` instead of parsing messages.
//
// `type` is one of the ERROR_TYPES below; `userMessage` is the
// friendly string shown to users; `original` keeps the raw error
// for debugging without exposing it to the UI.
// -------------------------------------------------------------

export const ERROR_TYPES = {
  NETWORK: 'network',
  TIMEOUT: 'timeout',
  SERVER: 'server',
  INVALID_RESPONSE: 'invalid_response',
  UNSUPPORTED_FILE: 'unsupported_file',
  CANCELLED: 'cancelled',
  UNKNOWN: 'unknown',
}

// Friendly, non-technical messages for each error type. The UI never
// shows raw technical errors — it always maps to one of these.
const USER_MESSAGES = {
  [ERROR_TYPES.NETWORK]: "We couldn't reach the server. Check your connection and try again.",
  [ERROR_TYPES.TIMEOUT]: 'The request took too long. Please try again.',
  [ERROR_TYPES.SERVER]: 'Something went wrong on our side. Please try again shortly.',
  [ERROR_TYPES.INVALID_RESPONSE]: "We received an unexpected response. Please try again.",
  [ERROR_TYPES.UNSUPPORTED_FILE]: "That file type isn't supported. Use PDF, DOCX, or TXT.",
  [ERROR_TYPES.CANCELLED]: "Analysis was cancelled.",
  [ERROR_TYPES.UNKNOWN]: "Something went wrong. Please try again.",
}

export class ApiError extends Error {
  constructor(type, options = {}) {
    super(USER_MESSAGES[type] || USER_MESSAGES[ERROR_TYPES.UNKNOWN])
    this.name = 'ApiError'
    this.type = type
    this.userMessage = USER_MESSAGES[type] || USER_MESSAGES[ERROR_TYPES.UNKNOWN]
    this.status = options.status ?? null
    this.original = options.original ?? null
  }
}

// Map a raw thrown error to an ApiError. Services use this so they
// can throw plain errors internally and centralize the mapping.
export function toApiError(error) {
  if (error instanceof ApiError) return error
  if (error?.name === 'AbortError') {
    return new ApiError(ERROR_TYPES.CANCELLED, { original: error })
  }
  if (error?.name === 'TypeError') {
    // fetch() throws TypeError on network failure.
    return new ApiError(ERROR_TYPES.NETWORK, { original: error })
  }
  return new ApiError(ERROR_TYPES.UNKNOWN, { original: error })
}
