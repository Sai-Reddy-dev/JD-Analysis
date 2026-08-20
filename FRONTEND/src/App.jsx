// App.jsx
// -------------------------------------------------------------
// Root component. Responsibilities:
// 1. Manage the theme (random on first visit, persisted to
//    localStorage, re-randomizable from the navbar).
// 2. Set up React Router routes.
// 3. Render the shared Layout (Navbar + page + Footer) and the
//    ToastProvider so any component can show notifications.
// 4. Own the keyboard-shortcuts help modal (global, opened from the
//    navbar or via shortcut).
// -------------------------------------------------------------

import { useCallback, useState } from 'react'
import { Routes, Route } from 'react-router-dom'

import { useTheme } from './hooks/useTheme'
import { ToastProvider } from './components/Toast/ToastContext'
import Layout from './components/Layout/Layout'
import Home from './pages/Home/Home'
import Results from './pages/Results/Results'
import KeyboardShortcutsModal from './components/KeyboardShortcutsModal/KeyboardShortcutsModal'
import './App.css'

function App() {
  const { theme, randomizeTheme } = useTheme()
  const [shortcutsOpen, setShortcutsOpen] = useState(false)

  const openShortcuts = useCallback(() => setShortcutsOpen(true), [])
  const closeShortcuts = useCallback(() => setShortcutsOpen(false), [])

  return (
    <ToastProvider>
      <Routes>
        {/* Layout wraps every route so Navbar/Footer appear once */}
        <Route
          element={
            <Layout
              theme={theme}
              onRandomizeTheme={randomizeTheme}
              onOpenShortcuts={openShortcuts}
            />
          }
        >
          <Route path="/" element={<Home />} />
          <Route path="/results" element={<Results />} />
        </Route>
      </Routes>
      <KeyboardShortcutsModal open={shortcutsOpen} onClose={closeShortcuts} />
    </ToastProvider>
  )
}

export default App
