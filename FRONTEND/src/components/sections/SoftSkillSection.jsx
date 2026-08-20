// sections/SoftSkillSection.jsx
// Soft skills shown as solid tags.

import ResultCard from '../ResultCard/ResultCard'
import Tag from '../Tag/Tag'
import './Sections.css'

function SoftSkillSection({ skills, query }) {
  const items = skills || []
  const copyText = items.join(', ')

  return (
    <ResultCard icon="🤝" title="Soft Skills" copyText={copyText}>
      {items.length === 0 ? (
        <p className="section__empty">No soft skills extracted.</p>
      ) : (
        <ul className="section__tags">
          {items.map((skill) => (
            <Tag
              key={skill}
              label={skill}
              variant="solid"
              highlighted={query && skill.toLowerCase().includes(query.toLowerCase())}
            />
          ))}
        </ul>
      )}
    </ResultCard>
  )
}

export default SoftSkillSection
