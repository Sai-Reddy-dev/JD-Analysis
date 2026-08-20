// PasteBox.jsx
// -------------------------------------------------------------
// Large textarea for pasting a job description. Shows live counts
// (characters, words, reading time) and Clear / Paste-from-Clipboard
// buttons. The text is lifted to the parent via onTextChange so the
// backend integration later only needs to read that one value.
// -------------------------------------------------------------

import { useState } from 'react'
import './PasteBox.css'

// Minimum meaningful length before Generate is allowed.
const MIN_CHARS = 100

// Sources shown as example chips under the placeholder hint.
const SOURCES = ['LinkedIn', 'WhatsApp', 'Company Career Page', 'Recruiter Email', 'Telegram', 'GitHub Jobs']

// Rough reading-time estimate: ~200 words per minute.
function estimateReadingTime(words) {
  if (words === 0) return '0 min'
  const minutes = Math.max(1, Math.round(words / 200))
  return `${minutes} min`
}

function PasteBox({ text, onTextChange }) {
  const [pasteFailed, setPasteFailed] = useState(false)

  const trimmed = text.trim()
  const charCount = text.length
  const wordCount = trimmed ? trimmed.split(/\s+/).length : 0
  const isTooShort = trimmed.length > 0 && trimmed.length < MIN_CHARS

  const handleChange = (event) => {
    onTextChange(event.target.value)
  }

  const handleClear = () => {
    onTextChange('')
  }

  // navigator.clipboard may be unavailable (insecure context / older
  // browsers); we degrade gracefully and show a hint.
  const handlePasteClipboard = async () => {
    try {
      const clipboardText = await navigator.clipboard.readText()
      if (clipboardText) {
        onTextChange(clipboardText)
        setPasteFailed(false)
      }
    } catch {
      setPasteFailed(true)
    }
  }

  return (
    <div className="paste-box">
      <textarea
        className="paste-box__textarea"
        placeholder="Paste your Job Description here..."
        value={text}
        onChange={handleChange}
        aria-label="Paste your job description"
        rows={10}
      />

      <div className="paste-box__sources" aria-label="Common sources">
        {SOURCES.map((source) => (
          <span key={source} className="paste-box__source">{source}</span>
        ))}
      </div>

      <div className="paste-box__meta">
        <span className="paste-box__count">{charCount} characters</span>
        <span className="paste-box__count">{wordCount} words</span>
        <span className="paste-box__count">~{estimateReadingTime(wordCount)} read</span>
      </div>

      {isTooShort && (
        <p className="paste-box__hint" role="status">
          Add at least {MIN_CHARS - trimmed.length} more characters for a meaningful analysis.
        </p>
      )}
      {pasteFailed && (
        <p className="paste-box__hint" role="status">
          Couldn't access the clipboard. Paste manually with Ctrl/Cmd + V.
        </p>
      )}

      <div className="paste-box__actions">
        <button
          type="button"
          className="paste-box__button"
          onClick={handleClear}
          disabled={!text}
        >
          Clear
        </button>
        <button
          type="button"
          className="paste-box__button paste-box__button--primary"
          onClick={handlePasteClipboard}
        >
          Paste from Clipboard
        </button>
      </div>
    </div>
  )
}

export { MIN_CHARS }
export default PasteBox
