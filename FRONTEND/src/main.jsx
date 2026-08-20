// main.jsx
// Entry point. Wraps <App /> in <BrowserRouter> so React Router
// works, and imports the global styles that every page relies on.

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'

// Order matters: variables.css defines the CSS custom properties
// that global.css depends on, so it must load first.
import './styles/variables.css'
import './styles/global.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
