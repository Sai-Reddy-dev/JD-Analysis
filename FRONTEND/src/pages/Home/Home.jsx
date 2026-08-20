// pages/Home/Home.jsx
// -------------------------------------------------------------
// Home page (route "/"). Composes the landing page sections, owns
// the input state (file OR pasted text), and starts an analysis via
// the useAnalysis hook.
//
// Both input modes produce a single `input` object so the backend
// receives one consistent request shape regardless of source:
//   { inputType: 'file', file, text: null }
//   { inputType: 'text', file: null, text }
//
// All business logic (calling the service, managing progress,
// cancellation) lives in useAnalysis. This component just renders
// the UI and reacts to the hook's state.
// -------------------------------------------------------------

import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Hero from '../../components/Hero/Hero'
import InputSelector, { INPUT_MODES } from '../../components/InputSelector/InputSelector'
import UploadBox from '../../components/UploadBox/UploadBox'
import PasteBox, { MIN_CHARS } from '../../components/PasteBox/PasteBox'
import GenerateButton from '../../components/GenerateButton/GenerateButton'
import Features from '../../components/Features/Features'
import LoadingOverlay from '../../components/Loading/Loading'
import { useAnalysis } from '../../hooks/useAnalysis'
import { useLocalAnalysis } from '../../hooks/useLocalAnalysis'
import { useKeyboardShortcuts } from '../../hooks/useKeyboardShortcuts'
import { normalizeAnalysis } from '../../models/analysisModel'
import './Home.css'

function Home() {
  const navigate = useNavigate()

  // Active input mode: file or text.
  const [mode, setMode] = useState(INPUT_MODES.FILE)

  // Lifted state for each mode.
  const [file, setFile] = useState(null)
  const [text, setText] = useState('')
  const [inputError, setInputError] = useState(null)

  // The analysis lifecycle (start / cancel / progress / result).
  const { state, result, error: analysisError, start, cancel } = useAnalysis()

  // Persist + restore the last analysis.
  const { save } = useLocalAnalysis()

  // When the analysis completes, save it and navigate to /results.
  useEffect(() => {
    if (state?.status === 'done' && result) {
      const inputType = mode
      const filename = mode === INPUT_MODES.FILE ? file?.name : null
      save(result, inputType, filename)
      navigate('/results', { state: { result: normalizeAnalysis(result) } })
    }
  }, [state, result, navigate, mode, file, save])

  // Smoothly scroll the upload section into view when the hero CTA
  // is clicked, instead of jumping.
  const handlePrimaryClick = () => {
    const target = document.getElementById('upload-section')
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  // Build the single input object the backend will receive. Keeping
  // one shape for both sources means future backend integration only
  // branches on `inputType`, not on which component was used.
  const buildInput = () => {
    if (mode === INPUT_MODES.FILE) {
      return { inputType: 'file', file, text: null }
    }
    return { inputType: 'text', file: null, text: text.trim() }
  }

  const isLoading = state?.status === 'running'

  // The Generate button is enabled only when the active mode has
  // valid, meaningful input.
  const isGenerateEnabled =
    mode === INPUT_MODES.FILE
      ? Boolean(file)
      : text.trim().length >= MIN_CHARS

  // Kick off the analysis. The hook owns the service call + progress;
  // this component just hands it the unified input object.
  const handleGenerate = () => {
    if (isLoading) return

    setInputError(null)
    const input = buildInput()
    start(input)
  }

  const handleFileChange = (nextFile) => {
    setInputError(null)
    setFile(nextFile)
  }

  const handleTextChange = (nextText) => {
    setInputError(null)
    setText(nextText)
  }

  // Ctrl+U scrolls to and focuses the upload area.
  useKeyboardShortcuts({
    'ctrl+u': () => {
      const target = document.getElementById('upload-section')
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    },
  })

  return (
    <div className="home">
      <Hero onPrimaryClick={handlePrimaryClick} />

      <section id="upload-section" className="home__upload">
        <div className="container">
          <h2 className="home__section-title">Upload your Job Description</h2>
          <p className="home__section-subtitle">
            Drop a file or paste the text below to get started.
          </p>

          <div className="home__selector">
            <InputSelector mode={mode} onModeChange={setMode} />
          </div>

          {mode === INPUT_MODES.FILE ? (
            <UploadBox
              file={file}
              onFileChange={handleFileChange}
              error={inputError}
              onError={setInputError}
            />
          ) : (
            <PasteBox text={text} onTextChange={handleTextChange} />
          )}

          {(inputError || analysisError?.userMessage) && (
            <p className="home__error" role="alert">
              {inputError || analysisError?.userMessage}
            </p>
          )}

          <div className="home__generate">
            <GenerateButton onClick={handleGenerate} disabled={!isGenerateEnabled || isLoading} />
          </div>
        </div>
      </section>

      <Features />

      {/* Overlay renders only while the pipeline is active */}
      {state && state.status !== 'idle' && (
        <LoadingOverlay state={state} onCancel={cancel} />
      )}
    </div>
  )
}

export default Home
