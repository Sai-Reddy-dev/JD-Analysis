// hooks/useToast.js
// -------------------------------------------------------------
// Reads the toast context exposed by ToastProvider. Any component
// under the provider can call `toast.success('...')` etc. without
// prop-drilling.
// -------------------------------------------------------------

import { useContext } from 'react'
import { ToastContext } from '../components/Toast/ToastContext'

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) {
    throw new Error('useToast must be used inside <ToastProvider>')
  }
  return ctx
}
