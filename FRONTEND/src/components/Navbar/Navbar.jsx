// Navbar.jsx
// -------------------------------------------------------------
// Top navigation bar. Shows the app brand and two actions:
//  - Randomize Theme: re-rolls the color theme (persisted).
//  - Keyboard Shortcuts help: opens the shortcuts modal.
// -------------------------------------------------------------

import ApiStatusIndicator from '../ApiStatusIndicator/ApiStatusIndicator'
import './Navbar.css'

function Navbar({ theme, onRandomizeTheme, onOpenShortcuts }) {
  return (
    <header className="navbar">
      <div className="navbar__brand">
        <span className="navbar__logo" aria-hidden="true">AI</span>
        <span className="navbar__title">AI Job Description Analyzer</span>
      </div>

      <div className="navbar__actions">
        <ApiStatusIndicator />
        <button
          type="button"
          className="navbar__btn"
          onClick={onRandomizeTheme}
          aria-label={`Randomize theme. Current: ${theme?.name ?? 'theme'}`}
          title="Randomize theme"
        >
          <span className="navbar__swatch" aria-hidden="true" style={{ background: theme?.primary }} />
          <span className="navbar__btn-label">Theme</span>
        </button>
        <button
          type="button"
          className="navbar__btn"
          onClick={onOpenShortcuts}
          aria-label="Keyboard shortcuts help"
          title="Keyboard shortcuts"
        >
          <span aria-hidden="true">⌨</span>
          <span className="navbar__btn-label">Shortcuts</span>
        </button>
      </div>
    </header>
  )
}

export default Navbar
