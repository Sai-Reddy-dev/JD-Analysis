// Toast/ToastItem.jsx
// -------------------------------------------------------------
// A single toast. Icon + message + close button, with a colored
// accent per variant. Slides in and fades out.
// -------------------------------------------------------------

import './Toast.css'

const ICONS = {
  success: '✓',
  error: '✕',
  warning: '!',
  info: 'i',
}

function ToastItem({ toast, onDismiss }) {
  return (
    <div
      className={`toast toast--${toast.variant}`}
      role="status"
      onClick={onDismiss}
    >
      <span className="toast__icon" aria-hidden="true">
        {ICONS[toast.variant] || ICONS.info}
      </span>
      <span className="toast__message">{toast.message}</span>
      <button
        type="button"
        className="toast__close"
        onClick={onDismiss}
        aria-label="Dismiss notification"
      >
        ×
      </button>
    </div>
  )
}

export default ToastItem
