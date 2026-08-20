// Tag.jsx
// -------------------------------------------------------------
// Reusable pill/tag chip. `variant` switches the visual style so
// skills, keywords, and soft skills can look distinct without
// duplicating markup.
// -------------------------------------------------------------

import './Tag.css'

function Tag({ label, variant = 'solid', highlighted = false }) {
  return (
    <li
      className={`tag tag--${variant} ${highlighted ? 'tag--highlighted' : ''}`}
    >
      {label}
    </li>
  )
}

export default Tag
