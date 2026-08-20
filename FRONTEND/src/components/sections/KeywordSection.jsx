// sections/KeywordSection.jsx
// ATS keywords shown as outline chips — visually distinct from skills.

import ResultCard from '../ResultCard/ResultCard'
import Tag from '../Tag/Tag'
import './Sections.css'

function KeywordSection({ keywords, query }) {
  const items = keywords || []
  const copyText = items.join(', ')

  return (
    <ResultCard icon="🎯" title="ATS Keywords" copyText={copyText}>
      {items.length === 0 ? (
        <p className="section__empty">No keywords extracted.</p>
      ) : (
        <ul className="section__tags">
          {items.map((keyword) => (
            <Tag
              key={keyword}
              label={keyword}
              variant="outline"
              highlighted={query && keyword.toLowerCase().includes(query.toLowerCase())}
            />
          ))}
        </ul>
      )}
    </ResultCard>
  )
}

export default KeywordSection
