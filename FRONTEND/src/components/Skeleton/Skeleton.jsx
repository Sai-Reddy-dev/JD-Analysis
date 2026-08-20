// Skeleton.jsx
// -------------------------------------------------------------
// Lightweight placeholder shown while the analysis loads. Mimics the
// shape of the real dashboard (overview cards + grid cards) so the
// layout doesn't jump when content arrives.
// -------------------------------------------------------------

import './Skeleton.css'

function Skeleton() {
  return (
    <div className="skeleton" aria-hidden="true">
      <div className="skeleton__header">
        <div className="skeleton__line skeleton__line--lg" />
        <div className="skeleton__line skeleton__line--md" />
        <div className="skeleton__meta">
          <div className="skeleton__pill" />
          <div className="skeleton__pill" />
          <div className="skeleton__pill" />
        </div>
      </div>

      <div className="skeleton__overview">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="skeleton__card" />
        ))}
      </div>

      <div className="skeleton__grid">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="skeleton__card skeleton__card--tall">
            <div className="skeleton__line skeleton__line--sm" />
            <div className="skeleton__line skeleton__line--md" />
            <div className="skeleton__line skeleton__line--lg" />
            <div className="skeleton__line skeleton__line--md" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Skeleton
