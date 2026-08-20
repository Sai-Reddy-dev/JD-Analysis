// Hero.jsx
// -------------------------------------------------------------
// Landing hero. Big headline, subtitle, a row of example insight
// chips, and two buttons. The primary button scrolls to the upload
// section (passed in via onPrimaryClick) so the user stays on the
// page instead of jumping routes.
// -------------------------------------------------------------

import './Hero.css'

// Small pills shown under the subtitle to hint at what the AI finds.
const examples = [
  'Job Role',
  'Required Skills',
  'Keywords',
  'Responsibilities',
  'Experience',
  'ATS Keywords',
  'Interview Topics',
]

function Hero({ onPrimaryClick }) {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <span className="hero__badge">AI-Powered Analysis</span>

        <h1 className="hero__title">AI Job Description Analyzer</h1>

        <p className="hero__subtitle">
          Upload any Job Description and instantly extract important insights using AI.
        </p>

        <ul className="hero__examples" aria-label="Examples of extracted insights">
          {examples.map((item) => (
            <li key={item} className="hero__example">{item}</li>
          ))}
        </ul>

        <div className="hero__actions">
          <button
            type="button"
            className="hero__button hero__button--primary"
            onClick={onPrimaryClick}
          >
            Analyze a Job Description
          </button>
          <button type="button" className="hero__button hero__button--secondary">
            Learn More
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero
