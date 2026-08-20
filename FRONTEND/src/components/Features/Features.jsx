// Features.jsx
// -------------------------------------------------------------
// Grid of six feature cards shown on the landing page. Each card is
// a small data object so the markup stays DRY and easy to extend —
// add an item to the array to get another card.
// -------------------------------------------------------------

import './Features.css'

const features = [
  {
    icon: '📄',
    title: 'Multi-format Upload',
    description: 'Supports PDF, DOCX and TXT.',
  },
  {
    icon: '🧠',
    title: 'AI Skill Extraction',
    description: 'Extract important technical skills.',
  },
  {
    icon: '🎯',
    title: 'ATS Keywords',
    description: 'Spot the keywords applicant tracking systems look for.',
  },
  {
    icon: '📊',
    title: 'Structured Analysis',
    description: 'Get a clean, organized breakdown of the role.',
  },
  {
    icon: '💼',
    title: 'Job Insights',
    description: 'Surface role, seniority and responsibilities at a glance.',
  },
  {
    icon: '⚡',
    title: 'Fast Processing',
    description: 'Receive insights in seconds, not minutes.',
  },
]

function Features() {
  return (
    <section className="features" aria-label="Features">
      <div className="container">
        <h2 className="features__heading">Everything you need to decode a job post</h2>
        <p className="features__subheading">
          Built to help job seekers and recruiters understand any description fast.
        </p>

        <ul className="features__grid">
          {features.map((feature) => (
            <li key={feature.title} className="feature-card">
              <span className="feature-card__icon" aria-hidden="true">{feature.icon}</span>
              <h3 className="feature-card__title">{feature.title}</h3>
              <p className="feature-card__description">{feature.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Features
