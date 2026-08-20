// BackToTop.jsx
// -------------------------------------------------------------
// Floating button that appears after the user scrolls down. Clicking
// it smoothly scrolls back to the top of the page.
// -------------------------------------------------------------

import { useScrollPosition } from '../../hooks/useScrollPosition'
import './BackToTop.css'

function BackToTop() {
  const visible = useScrollPosition(500)

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (!visible) return null

  return (
    <button
      type="button"
      className="back-to-top"
      onClick={scrollToTop}
      aria-label="Back to top"
    >
      ↑
    </button>
  )
}

export default BackToTop
