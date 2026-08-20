// sections/RawJsonSection.jsx
// -------------------------------------------------------------
// Collapsible pretty-printed JSON view of the raw analysis. Collapsed
// by default — useful for debugging or future backend inspection.
// -------------------------------------------------------------

import { useState } from 'react'
import ResultCard from '../ResultCard/ResultCard'
import './Sections.css'

function RawJsonSection({ data }) {
  const [open, setOpen] = useState(false)
  const json = JSON.stringify(data, null, 2)

  return (
    <ResultCard icon="🔧" title="Raw AI Output" copyText={json}>
      <button
        type="button"
        className="section__toggle"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        {open ? 'Hide' : 'Show'} JSON
      </button>
      {open && (
        <pre className="section__json"><code>{json}</code></pre>
      )}
    </ResultCard>
  )
}

export default RawJsonSection
