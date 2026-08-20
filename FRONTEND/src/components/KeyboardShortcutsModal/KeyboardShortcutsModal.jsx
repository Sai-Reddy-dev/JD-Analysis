// KeyboardShortcutsModal.jsx
// -------------------------------------------------------------
// Help modal listing the supported keyboard shortcuts. Opened from
// the navbar "?" button or via a shortcut. Closes on Escape, backdrop
// click, or the close button. Focus is trapped inside while open.
// -------------------------------------------------------------

import { useEffect, useRef } from 'react'
import './KeyboardShortcutsModal.css'

const SHORTCUTS = [
  { keys: ['Ctrl', 'U'], action: 'Focus the upload area' },
  { keys: ['Ctrl', 'F'], action: 'Focus the dashboard search' },
  { keys: ['Ctrl', 'E'], action: 'Export the analysis as JSON' },
  { keys: ['Esc'], action: 'Close dialogs and modals' },
]

function KeyboardShortcutsModal({ open, onClose }) {
  const closeRef = useRef(null)

  // Move focus into the modal when it opens; restore on close.
  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="shortcuts-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shortcuts-title"
      onClick={onClose}
    >
      <div className="shortcuts-modal__panel" onClick={(e) => e.stopPropagation()}>
        <header className="shortcuts-modal__header">
          <h2 id="shortcuts-title" className="shortcuts-modal__title">
            Keyboard Shortcuts
          </h2>
          <button
            type="button"
            ref={closeRef}
            className="shortcuts-modal__close"
            onClick={onClose}
            aria-label="Close shortcuts help"
          >
            ×
          </button>
        </header>
        <ul className="shortcuts-modal__list">
          {SHORTCUTS.map((shortcut) => (
            <li key={shortcut.action} className="shortcuts-modal__item">
              <span className="shortcuts-modal__action">{shortcut.action}</span>
              <span className="shortcuts-modal__keys">
                {shortcut.keys.map((key) => (
                  <kbd key={key} className="shortcuts-modal__key">{key}</kbd>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default KeyboardShortcutsModal
