// utils/pipeline.js
// -------------------------------------------------------------
// The processing pipeline. This file owns the staged progress UI
// state. Today it SIMULATES the backend stages with timers so the
// loading overlay has something to show. When the real backend is
// ready, the service layer drives completion — the controller's
// `complete()` / `fail()` / `cancel()` / `reset()` methods are
// called by useAnalysis, and the simulated `start()` can be kept
// (for the staged progress animation) or replaced.
//
// Architecture:
//   LoadingOverlay (UI)  ->  ProcessingController (progress state)
//   useAnalysis (hook)   ->  jobAnalyzerService (network)
// -------------------------------------------------------------

// Each step mirrors one real backend operation. `progressTarget` is
// the % the progress bar reaches when this step finishes, so the bar
// advances naturally instead of jumping in equal chunks.
export const PIPELINE_STEPS = [
  { id: 'upload',           label: 'Uploading File',                    message: 'Uploading your document...',     progressTarget: 12 },
  { id: 'extract',          label: 'Extracting Text',                   message: 'Reading the file...',            progressTarget: 25 },
  { id: 'clean',            label: 'Cleaning Document',                 message: 'Cleaning extracted content...', progressTarget: 40 },
  { id: 'send',             label: 'Sending to AI',                      message: 'Sending document to AI...',      progressTarget: 55 },
  { id: 'understand',       label: 'AI Understanding Job Description',  message: 'Understanding job requirements...', progressTarget: 72 },
  { id: 'extract-skills',   label: 'Extracting Skills & Keywords',       message: 'Extracting required skills...',  progressTarget: 88 },
  { id: 'build',            label: 'Building Dashboard',                message: 'Building dashboard...',          progressTarget: 96 },
  { id: 'prepare',          label: 'Preparing Results',                 message: 'Preparing structured insights...', progressTarget: 100 },
]

// Total seconds shown on the countdown. ~6s matches 8 steps × ~800ms.
export const ESTIMATED_SECONDS = 6

// Possible status for a single step. Kept as constants so the UI
// can switch on strings without typos.
export const STEP_STATUS = {
  WAITING: 'waiting',
  RUNNING: 'running',
  COMPLETED: 'completed',
}

// Overall pipeline status.
export const PIPELINE_STATUS = {
  IDLE: 'idle',
  RUNNING: 'running',
  DONE: 'done',
  CANCELLED: 'cancelled',
  FAILED: 'failed',
}

// A framework-agnostic controller. It owns the pipeline state and
// notifies subscribers on every change. The UI subscribes to it,
// so React state and processing logic stay fully separated.
export class ProcessingController {
  constructor() {
    this.listeners = new Set()
    this.timers = []
    this.cancelled = false
    this.state = this._initialState()
  }

  _initialState() {
    return {
      status: PIPELINE_STATUS.IDLE,
      currentStepIndex: -1,
      stepStatuses: PIPELINE_STEPS.map(() => STEP_STATUS.WAITING),
      progress: 0,
      message: '',
      timeRemaining: ESTIMATED_SECONDS,
    }
  }

  // Subscribe to state changes. Returns an unsubscribe function.
  subscribe(listener) {
    this.listeners.add(listener)
    listener(this.state)
    return () => this.listeners.delete(listener)
  }

  _emit(partial) {
    this.state = { ...this.state, ...partial }
    this.listeners.forEach((fn) => fn(this.state))
  }

  _clearTimers() {
    this.timers.forEach((t) => clearTimeout(t))
    this.timers = []
  }

  // Simulated delay per step (700–900ms). Replace with real latency.
  _stepDelay() {
    return 700 + Math.random() * 200
  }

  _wait(ms) {
    return new Promise((resolve) => {
      this.timers.push(setTimeout(resolve, ms))
    })
  }

  // Start the staged progress animation. `input` is accepted so the
  // real backend can use it later; the simulation ignores it.
  // The animation runs independently of the actual service call —
  // useAnalysis calls `complete()` when the service resolves.
  async start(input) {
    this.cancelled = false
    this._clearTimers()
    this._emit({ ...this._initialState(), status: PIPELINE_STATUS.RUNNING })
    this._startCountdown()

    for (let i = 0; i < PIPELINE_STEPS.length; i++) {
      if (this.cancelled) return
      const step = PIPELINE_STEPS[i]

      const stepStatuses = [...this.state.stepStatuses]
      stepStatuses[i] = STEP_STATUS.RUNNING
      this._emit({
        currentStepIndex: i,
        stepStatuses,
        message: step.message,
        progress: i === 0 ? 5 : this.state.progress,
      })
      this._easeProgress(step.progressTarget)

      // Simulate the backend work for this step.
      await this._wait(this._stepDelay())
      if (this.cancelled) return

      stepStatuses[i] = STEP_STATUS.COMPLETED
      this._emit({ stepStatuses, progress: step.progressTarget })
    }

    // If the service hasn't called complete()/fail() yet, hold on
    // the final step rather than declaring done — the service owns
    // the authoritative completion.
    if (!this.cancelled && this.state.status === PIPELINE_STATUS.RUNNING) {
      this._emit({ message: 'Almost finished...', timeRemaining: 0 })
    }
  }

  // Called by useAnalysis when the service resolves successfully.
  complete() {
    this._clearTimers()
    this.cancelled = true
    const stepStatuses = PIPELINE_STEPS.map(() => STEP_STATUS.COMPLETED)
    this._emit({
      status: PIPELINE_STATUS.DONE,
      stepStatuses,
      progress: 100,
      message: 'Done',
      timeRemaining: 0,
    })
  }

  // Called by useAnalysis when the service rejects.
  fail() {
    this._clearTimers()
    this.cancelled = true
    this._emit({ status: PIPELINE_STATUS.FAILED })
  }

  cancel() {
    this.cancelled = true
    this._clearTimers()
    this._emit({ status: PIPELINE_STATUS.CANCELLED })
  }

  // Reset back to idle (used after navigation / retry).
  reset() {
    this._clearTimers()
    this.cancelled = false
    this._emit(this._initialState())
  }

  // Countdown that ticks once per second for the "time remaining" readout.
  _startCountdown() {
    const tick = () => {
      if (this.cancelled) return
      const next = Math.max(0, this.state.timeRemaining - 1)
      this._emit({ timeRemaining: next })
      if (next > 0) this.timers.push(setTimeout(tick, 1000))
    }
    this.timers.push(setTimeout(tick, 1000))
  }

  // Smoothly ease the progress bar toward the current step's target
  // so it glides instead of jumping.
  _easeProgress(target) {
    const ease = () => {
      if (this.cancelled) return
      const current = this.state.progress
      if (Math.abs(target - current) < 0.5) return
      this._emit({ progress: current + (target - current) * 0.12 })
      this.timers.push(setTimeout(ease, 50))
    }
    ease()
  }
}
