// sections/TechStackSection.jsx
// Categorized technologies. Categories with no data are hidden.

import ResultCard from '../ResultCard/ResultCard'
import Tag from '../Tag/Tag'
import './Sections.css'

// Label + key for each tech-stack category. Order is intentional.
const CATEGORIES = [
  { key: 'languages',  label: 'Programming Languages' },
  { key: 'frameworks', label: 'Frameworks' },
  { key: 'libraries',  label: 'Libraries' },
  { key: 'cloud',      label: 'Cloud' },
  { key: 'databases',  label: 'Databases' },
  { key: 'devOps',     label: 'DevOps' },
]

function TechStackSection({ techStack, query }) {
  const stack = techStack || {}
  const copyText = CATEGORIES
    .map((c) => `${c.label}: ${(stack[c.key] || []).join(', ')}`)
    .join('\n')

  return (
    <ResultCard icon="🛠️" title="Technical Stack" copyText={copyText}>
      <div className="section__tech">
        {CATEGORIES.map((category) => {
          const items = stack[category.key] || []
          if (items.length === 0) return null // hide empty categories
          return (
            <div key={category.key} className="section__tech-group">
              <h4 className="section__tech-label">{category.label}</h4>
              <ul className="section__tags">
                {items.map((item) => (
                  <Tag
                    key={item}
                    label={item}
                    variant="solid"
                    highlighted={query && item.toLowerCase().includes(query.toLowerCase())}
                  />
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </ResultCard>
  )
}

export default TechStackSection
