// ExportButtons.jsx
// -------------------------------------------------------------
// Top-right dashboard actions. Both buttons are simulated for now —
// no backend. When the backend is ready, wire these to a download /
// print endpoint or client-side export of the analysis JSON.
// -------------------------------------------------------------

import './ExportButtons.css'

function ExportButtons({ onExportJson, onPrint }) {
  return (
    <div className="export-buttons">
      <button type="button" className="export-buttons__btn" onClick={onExportJson}>
        Export JSON
      </button>
      <button type="button" className="export-buttons__btn" onClick={onPrint}>
        Print Report
      </button>
    </div>
  )
}

export default ExportButtons
