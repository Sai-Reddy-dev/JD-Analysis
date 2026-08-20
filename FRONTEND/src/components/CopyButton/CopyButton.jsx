// CopyButton.jsx
// -------------------------------------------------------------
// Small button that copies the given text and fires a toast via the
// useCopy hook. Centralizes clipboard behavior + notifications so
// every section's Copy button behaves identically.
// -------------------------------------------------------------

import { useCopy } from '../../hooks/useCopy'
import './CopyButton.css'

function CopyButton({ text, label = 'Copy', successMessage = 'Copied to clipboard' }) {
  const copy = useCopy()

  return (
    <button
      type="button"
      className="copy-button"
      onClick={() => copy(text, successMessage)}
      aria-label={label}
      title={label}
    >
      Copy
    </button>
  )
}

export default CopyButton
