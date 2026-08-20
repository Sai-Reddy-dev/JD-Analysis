// ResultCard.jsx
// -------------------------------------------------------------
// Reusable card shell for every dashboard section. Renders a header
// with an optional icon, title, and a Copy button, then the body.
// Keeping the shell shared means new sections only provide content.
// -------------------------------------------------------------

import CopyButton from '../CopyButton/CopyButton'
import './ResultCard.css'

function ResultCard({ icon, title, copyText, children }) {
  return (
    <article className="result-card">
      <header className="result-card__header">
        <h3 className="result-card__title">
          {icon && <span className="result-card__icon" aria-hidden="true">{icon}</span>}
          {title}
        </h3>
        {copyText && (
          <CopyButton
            text={copyText}
            label={`Copy ${title}`}
            successMessage={`Copied ${title}`}
          />
        )}
      </header>
      <div className="result-card__body">{children}</div>
    </article>
  )
}

export default ResultCard
