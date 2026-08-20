// sections/PreferredSkillSection.jsx
// Preferred (nice-to-have) skills shown as outline tags.

import ResultCard from '../ResultCard/ResultCard'
import Tag from '../Tag/Tag'
import './Sections.css'

function PreferredSkillSection({ skills, query }) {
  const items = skills || []
  const copyText = items.join(', ')

  return (
    <ResultCard icon="⭐" title="Preferred Skills" copyText={copyText}>
      {items.length === 0 ? (
        <p className="section__empty">No preferred skills extracted.</p>
      ) : (
        <ul className="section__tags">
          {items.map((skill) => (
            <Tag
              key={skill}
              label={skill}
              variant="outline"
              highlighted={query && skill.toLowerCase().includes(query.toLowerCase())}
            />
          ))}
        </ul>
      )}
    </ResultCard>
  )
}

export default PreferredSkillSection
