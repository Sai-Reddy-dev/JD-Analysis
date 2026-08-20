// sections/InterviewSection.jsx
// Likely interview topics shown as solid tags.

import ResultCard from '../ResultCard/ResultCard'
import Tag from '../Tag/Tag'
import './Sections.css'

function InterviewSection({ topics, query }) {
  const items = topics || []
  const copyText = items.join(', ')

  return (
    <ResultCard icon="🎤" title="Interview Preparation" copyText={copyText}>
      {items.length === 0 ? (
        <p className="section__empty">No interview topics extracted.</p>
      ) : (
        <ul className="section__tags">
          {items.map((topic) => (
            <Tag
              key={topic}
              label={topic}
              variant="solid"
              highlighted={query && topic.toLowerCase().includes(query.toLowerCase())}
            />
          ))}
        </ul>
      )}
    </ResultCard>
  )
}

export default InterviewSection
