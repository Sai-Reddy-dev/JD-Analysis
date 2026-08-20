// GenerateButton.jsx
// Large CTA for the upload section. Disabled until a valid file is
// selected, so users can't trigger analysis without a file.

import './GenerateButton.css'

function GenerateButton({ onClick, disabled }) {
  return (
    <button
      type="button"
      className="generate-button"
      onClick={onClick}
      disabled={disabled}
      aria-disabled={disabled}
    >
      Generate Analysis
    </button>
  )
}

export default GenerateButton
