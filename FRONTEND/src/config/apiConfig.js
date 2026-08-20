// config/apiConfig.js
// -------------------------------------------------------------
// Central API configuration. This is the ONLY place where the
// backend base URL lives. Every service imports from here so the
// URL never gets hardcoded inside a component.
//
// The value comes from the Vite environment variable VITE_API_URL.
// For local development, copy .env.example to .env and set it.
// For production, set the same variable in your hosting provider's
// environment settings (e.g. Vercel / Netlify / Render dashboard).
// -------------------------------------------------------------

export const API_CONFIG = {
  // Backend base URL. Falls back to the local Express server when
  // no environment variable is provided.
  BASE_URL: import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1',

  // Request timeout in milliseconds.
  TIMEOUT: 30000,

  // Health-check endpoint (relative to BASE_URL).
  HEALTH_ENDPOINT: '/health',

  // Analysis endpoint (relative to BASE_URL).
  ANALYZE_ENDPOINT: '/analyze',
}

// True when a real backend URL has been configured. Services use
// this to decide whether to hit the network or run the simulation.
export const isBackendConfigured = Boolean(API_CONFIG.BASE_URL)
