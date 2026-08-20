// Toast/ToastContainer.jsx
// -------------------------------------------------------------
// Renders the active toasts in a fixed stack. Pure presentation —
// the provider owns the list and the dismiss logic.
// -------------------------------------------------------------

import ToastItem from './ToastItem'
import './Toast.css'

function ToastContainer({ toasts, onDismiss }) {
  return (
    <div className="toast-container" role="region" aria-live="polite" aria-label="Notifications">
      {toasts.map((toast) => (
        <ToastItem
          key={toast.id}
          toast={toast}
          onDismiss={() => onDismiss(toast.id)}
        />
      ))}
    </div>
  )
}

export default ToastContainer
