// DashboardNav.jsx
// -------------------------------------------------------------
// Sticky navigation tabs for the Results dashboard. Clicking a tab
// smoothly scrolls to that section; the active tab is highlighted
// based on the section currently in view (scroll-spy).
// -------------------------------------------------------------

import './DashboardNav.css'

function DashboardNav({ tabs, activeId, onSelect }) {
  return (
    <nav className="dashboard-nav" aria-label="Dashboard sections">
      <ul className="dashboard-nav__list">
        {tabs.map((tab) => (
          <li key={tab.id}>
            <button
              type="button"
              className={`dashboard-nav__tab ${activeId === tab.id ? 'dashboard-nav__tab--active' : ''}`}
              aria-current={activeId === tab.id ? 'true' : undefined}
              onClick={() => onSelect(tab.id)}
            >
              <span className="dashboard-nav__icon" aria-hidden="true">{tab.icon}</span>
              <span className="dashboard-nav__label">{tab.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default DashboardNav
