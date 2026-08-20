// Toast/ToastContext.js
// -------------------------------------------------------------
// Context + provider for the toast system. Components call
// `toast.success(...)` etc. and the provider renders the toasts.
// -------------------------------------------------------------

import { createContext, useCallback, useRef, useState } from 'react'
import ToastContainer from './ToastContainer'

export const ToastContext = createContext(null)

let nextId = 1

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const timers = useRef(new Map())

  const dismiss = useCallback((id) => {
    setToasts((current) => current.filter((t) => t.id !== id))
    const timer = timers.current.get(id)
    if (timer) {
      clearTimeout(timer)
      timers.current.delete(id)
    }
  }, [])

  const show = useCallback(
    (message, variant = 'info') => {
      const id = nextId++
      setToasts((current) => [...current, { id, message, variant }])
      const timer = setTimeout(() => dismiss(id), 3200)
      timers.current.set(id, timer)
      return id
    },
    [dismiss],
  )

  // Stable API object — memoized so consumers don't re-render on
  // every toast change.
  const api = useRef({
    success: (msg) => show(msg, 'success'),
    error: (msg) => show(msg, 'error'),
    warning: (msg) => show(msg, 'warning'),
    info: (msg) => show(msg, 'info'),
    dismiss,
  }).current

  return (
    <ToastContext.Provider value={api}>
      {children}
      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </ToastContext.Provider>
  )
}
