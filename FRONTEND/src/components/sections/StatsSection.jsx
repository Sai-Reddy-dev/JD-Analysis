// sections/StatsSection.jsx
// -------------------------------------------------------------
// Quick numeric metrics derived from the analysis. Numeric values
// animate from 0 up to their target using useCountUp; non-numeric
// values (e.g. "2+ Years") display as-is.
// -------------------------------------------------------------

import ResultCard from '../ResultCard/ResultCard'
import { useCountUp } from '../../hooks/useCountUp'
import './Sections.css'

// A single stat that animates if its value is a number.
function AnimatedStat({ stat }) {
  const animated = useCountUp(typeof stat.value === 'number' ? stat.value : 0)
  const display = typeof stat.value === 'number' ? animated : stat.value

  return (
    <li className="section__stat">
      <span className="section__stat-value">{display}</span>
      <span className="section__stat-label">{stat.label}</span>
    </li>
  )
}

function StatsSection({ stats }) {
  const items = stats || []
  const copyText = items.map((s) => `${s.label}: ${s.value}`).join('\n')

  return (
    <ResultCard icon="📊" title="Quick Statistics" copyText={copyText}>
      <ul className="section__stats">
        {items.map((stat) => (
          <AnimatedStat key={stat.label} stat={stat} />
        ))}
      </ul>
    </ResultCard>
  )
}

export default StatsSection
