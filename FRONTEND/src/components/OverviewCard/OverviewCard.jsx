// OverviewCard.jsx
// -------------------------------------------------------------
// One of the four summary cards at the top of the dashboard.
// Presentational: it just renders an icon, label, and value.
// -------------------------------------------------------------

import './OverviewCard.css'

function OverviewCard({ icon, label, value }) {
  return (
    <article className="overview-card">
      <span className="overview-card__icon" aria-hidden="true">{icon}</span>
      <span className="overview-card__label">{label}</span>
      <span className="overview-card__value">{value || '—'}</span>
    </article>
  )
}

export default OverviewCard
