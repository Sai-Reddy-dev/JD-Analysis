// InputSelector.jsx
// -------------------------------------------------------------
// Segmented toggle that switches the input mode between
// "Upload File" and "Paste Text". Only one mode is active at a
// time. The active tab uses the current theme color.
// -------------------------------------------------------------

import './InputSelector.css'

// The two modes are constants so strings stay consistent everywhere.
export const INPUT_MODES = {
  FILE: 'file',
  TEXT: 'text',
}

function InputSelector({ mode, onModeChange }) {
  return (
    <div className="input-selector" role="tablist" aria-label="Input method">
      <button
        type="button"
        role="tab"
        aria-selected={mode === INPUT_MODES.FILE}
        className={`input-selector__tab ${mode === INPUT_MODES.FILE ? 'input-selector__tab--active' : ''}`}
        onClick={() => onModeChange(INPUT_MODES.FILE)}
      >
        Upload File
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={mode === INPUT_MODES.TEXT}
        className={`input-selector__tab ${mode === INPUT_MODES.TEXT ? 'input-selector__tab--active' : ''}`}
        onClick={() => onModeChange(INPUT_MODES.TEXT)}
      >
        Paste Text
      </button>
    </div>
  )
}

export default InputSelector
