// sections/ResumeTipsSection.jsx
// Resume improvement recommendations as a bullet list.

import ResultCard from '../ResultCard/ResultCard'
import './Sections.css'

function ResumeTipsSection({ tips, query }) {
  const items = tips || []
  const copyText = items.map((t) => `• ${t}`).join('\n')

  return (
    <ResultCard icon="✍️" title="Resume Improvement Tips" copyText={copyText}>
      {items.length === 0 ? (
        <p className="section__empty">No resume tips extracted.</p>
      ) : (
        <ul className="section__list">
          {items.map((tip, index) => {
            const matches = query && tip.toLowerCase().includes(query.toLowerCase())
            return (
              <li
                key={index}
                className={`section__list-item ${matches ? 'section__list-item--highlight' : ''}`}
              >
                {tip}
              </li>
            )
          })}
        </ul>
      )}
    </ResultCard>
  )
}

export default ResumeTipsSection
