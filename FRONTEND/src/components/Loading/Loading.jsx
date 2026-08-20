// LoadingOverlay.jsx
// -------------------------------------------------------------
// Fullscreen modal shown while the pipeline runs. This is a pure
// UI component: it reads state from the ProcessingController via
// the `state` prop and renders it. It contains NO timing logic, so
// swapping the simulation for a real backend changes only the
// controller — this file stays as-is.
// -------------------------------------------------------------

import { PIPELINE_STEPS, STEP_STATUS } from '../../utils/pipeline'
import './Loading.css'

// Small presentational piece: the icon for one step based on status.
function StepIcon({ status }) {
  if (status === STEP_STATUS.COMPLETED) {
    return <span className="loading-step__check" aria-hidden="true">✔</span>
  }
  if (status === STEP_STATUS.RUNNING) {
    return <span className="loading-step__spinner" aria-hidden="true" />
  }
  return <span className="loading-step__circle" aria-hidden="true" />
}

function LoadingOverlay({ state, onCancel }) {
  const {
    currentStepIndex,
    stepStatuses,
    progress,
    message,
    timeRemaining,
  } = state

  // Round for display; 0 shows as "Done" per spec.
  const progressPercent = Math.round(progress)
  const timeLabel = timeRemaining > 0 ? `${timeRemaining} sec` : 'Done'

  return (
    <div
      className="loading-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Analyzing job description"
      aria-busy="true"
    >
      <div className="loading-overlay__card">
        {/* Header */}
        <div className="loading-overlay__header">
          <span className="loading-overlay__ai-icon" aria-hidden="true">✦</span>
          <h2 className="loading-overlay__title">Analyzing Job Description</h2>
          <p className="loading-overlay__subtitle">
            Please wait while we process your document.
          </p>
        </div>

        {/* Live message */}
        <p className="loading-overlay__message" aria-live="polite">
          {message}
        </p>

        {/* Progress bar */}
        <div
          className="loading-overlay__progress"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="loading-overlay__progress-fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="loading-overlay__meta">
          <span className="loading-overlay__percent">{progressPercent}%</span>
          <span className="loading-overlay__time">
            Estimated Time Remaining: {timeLabel}
          </span>
        </div>

        {/* Steps list */}
        <ol className="loading-overlay__steps">
          {PIPELINE_STEPS.map((step, index) => (
            <li
              key={step.id}
              className={`loading-step loading-step--${stepStatuses[index]}`}
            >
              <StepIcon status={stepStatuses[index]} />
              <span className="loading-step__label">{step.label}</span>
            </li>
          ))}
        </ol>

        {/* Cancel button — lets the user abort an in-flight analysis */}
        {onCancel && (
          <button
            type="button"
            className="loading-overlay__cancel"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  )
}

export default LoadingOverlay
