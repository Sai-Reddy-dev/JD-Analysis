// sections/ResponsibilitySection.jsx
// Bullet list of responsibilities, with search highlighting.

import ResultCard from '../ResultCard/ResultCard'
import './Sections.css'

function ResponsibilitySection({ responsibilities, query }) {
  const items = responsibilities || []
  const copyText = items.map((r) => `• ${r}`).join('\n')

  return (
    <ResultCard icon="📋" title="Responsibilities" copyText={copyText}>
      {items.length === 0 ? (
        <p className="section__empty">No responsibilities extracted.</p>
      ) : (
        <ul className="section__list">
          {items.map((item, index) => {
            const matches = query && item.toLowerCase().includes(query.toLowerCase())
            return (
              <li
                key={index}
                className={`section__list-item ${matches ? 'section__list-item--highlight' : ''}`}
              >
                {item}
              </li>
            )
          })}
        </ul>
      )}
    </ResultCard>
  )
}

export default ResponsibilitySection
