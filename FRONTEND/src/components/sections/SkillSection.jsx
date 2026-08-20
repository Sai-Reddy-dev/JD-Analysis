// sections/SkillSection.jsx
// Displays required skills as solid theme-colored tags.

import ResultCard from '../ResultCard/ResultCard'
import Tag from '../Tag/Tag'
import './Sections.css'

function SkillSection({ skills, query }) {
  const items = skills || []
  const copyText = items.join(', ')

  return (
    <ResultCard icon="🧠" title="Required Skills" copyText={copyText}>
      {items.length === 0 ? (
        <p className="section__empty">No skills extracted.</p>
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

export default SkillSection
