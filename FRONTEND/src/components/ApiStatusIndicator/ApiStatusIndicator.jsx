// components/ApiStatusIndicator/ApiStatusIndicator.jsx
// -------------------------------------------------------------
// Small colored dot + label showing the backend connection status.
// Reads from useApiStatus so the navbar just drops it in.
// -------------------------------------------------------------

import { useApiStatus } from '../../hooks/useApiStatus'
import './ApiStatusIndicator.css'

const STATUS_DISPLAY = {
  unknown: { dot: '⚫', label: 'Unknown', className: 'api-status--unknown' },
  checking: { dot: '🟡', label: 'Checking', className: 'api-status--checking' },
  online: { dot: '🟢', label: 'Connected', className: 'api-status--online' },
  offline: { dot: '🔴', label: 'Offline', className: 'api-status--offline' },
}

function ApiStatusIndicator() {
  const { status } = useApiStatus()
  const display = STATUS_DISPLAY[status] || STATUS_DISPLAY.unknown

  return (
    <span
      className={`api-status ${display.className}`}
      role="status"
      aria-label={`Backend ${display.label}`}
      title={`Backend ${display.label}`}
    >
      <span className="api-status__dot" aria-hidden="true">{display.dot}</span>
      <span className="api-status__label">{display.label}</span>
    </span>
  )
}

export default ApiStatusIndicator
