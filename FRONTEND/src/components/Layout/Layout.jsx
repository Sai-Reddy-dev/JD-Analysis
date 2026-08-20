// Layout.jsx
// -------------------------------------------------------------
// Reusable page shell. Renders the Navbar, a place for the current
// page to appear (via <Outlet />), and the Footer.
//
// Using <Outlet /> means every route automatically gets the navbar
// and footer without each page importing them. This keeps pages
// short and avoids duplicate layout code.
//
// Props are forwarded to the Navbar so App can own the theme and
// shortcuts-modal state without Layout re-implementing it.
// -------------------------------------------------------------

import { Outlet } from 'react-router-dom'
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import './Layout.css'

function Layout({ theme, onRandomizeTheme, onOpenShortcuts }) {
  return (
    <>
      <Navbar
        theme={theme}
        onRandomizeTheme={onRandomizeTheme}
        onOpenShortcuts={onOpenShortcuts}
      />
      {/* Outlet renders whichever route is active (Home / Results) */}
      <main className="app-main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default Layout
