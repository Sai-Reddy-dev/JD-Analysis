// UploadBox.jsx
// -------------------------------------------------------------
// Premium drag-and-drop uploader. Responsibilities:
//  - Accept PDF, DOCX, TXT only; reject other types.
//  - Enforce a 10 MB max size.
//  - Show a friendly error when validation fails.
//  - Show a file preview (icon, name, size, remove, replace).
//  - Keep only ONE file; choosing another replaces the previous.
//
// The selected File is lifted to the parent via onFileChange so the
// backend integration later only needs to read that one value.
// -------------------------------------------------------------

import { useRef, useState } from 'react'
import './UploadBox.css'

// Allowed MIME types and extensions for validation.
const ACCEPTED_EXTENSIONS = ['pdf', 'docx', 'txt']
const MAX_SIZE_BYTES = 10 * 1024 * 1024 // 10 MB

// Turn raw byte count into a readable string (e.g. "1.2 MB").
function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

// Pick an emoji icon based on the file extension for the preview.
function getFileIcon(name) {
  const ext = name.split('.').pop().toLowerCase()
  if (ext === 'pdf') return '📕'
  if (ext === 'docx') return '📘'
  if (ext === 'txt') return '📄'
  return '📄'
}

function UploadBox({ file, onFileChange, error, onError }) {
  const inputRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)

  // Validate a single File object and either accept it or report an error.
  const validateAndAccept = (selected) => {
    if (!selected) return

    const ext = selected.name.split('.').pop().toLowerCase()
    if (!ACCEPTED_EXTENSIONS.includes(ext)) {
      onError('Unsupported file type. Please upload a PDF, DOCX, or TXT file.')
      return
    }

    if (selected.size > MAX_SIZE_BYTES) {
      onError('File is too large. The maximum size is 10 MB.')
      return
    }

    onError(null) // clear any previous error
    onFileChange(selected) // lift the valid file up to the parent
  }

  const handleInputChange = (event) => {
    const selected = event.target.files?.[0]
    validateAndAccept(selected)
    // Reset so selecting the same file again still fires onChange.
    event.target.value = ''
  }

  const handleDrop = (event) => {
    event.preventDefault()
    setIsDragging(false)
    const selected = event.dataTransfer.files?.[0]
    validateAndAccept(selected)
  }

  const handleDragOver = (event) => {
    event.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const openFilePicker = () => {
    inputRef.current?.click()
  }

  const handleRemove = () => {
    onFileChange(null)
    onError(null)
  }

  // ----- File selected: show the preview card -----
  if (file) {
    return (
      <div className="upload-box upload-box--filled">
        <div className="upload-preview">
          <span className="upload-preview__icon" aria-hidden="true">
            {getFileIcon(file.name)}
          </span>

          <div className="upload-preview__info">
            <span className="upload-preview__name" title={file.name}>{file.name}</span>
            <span className="upload-preview__size">{formatFileSize(file.size)}</span>
          </div>

          <div className="upload-preview__actions">
            <button type="button" className="upload-preview__button" onClick={openFilePicker}>
              Replace
            </button>
            <button
              type="button"
              className="upload-preview__button upload-preview__button--remove"
              onClick={handleRemove}
              aria-label="Remove selected file"
            >
              Remove
            </button>
          </div>
        </div>

        <input
          ref={inputRef}
          type="file"
          className="upload-box__input"
          onChange={handleInputChange}
          accept=".pdf,.docx,.txt"
        />
      </div>
    )
  }

  // ----- No file yet: show the dropzone -----
  return (
    <div
      className={`upload-box ${isDragging ? 'upload-box--dragging' : ''}`}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      <div className="upload-box__icon" aria-hidden="true">⬆️</div>

      <p className="upload-box__title">Drag &amp; Drop your Job Description</p>
      <p className="upload-box__formats">
        Supported files: <strong>PDF</strong> · <strong>DOCX</strong> · <strong>TXT</strong>
      </p>

      <button type="button" className="upload-box__browse" onClick={openFilePicker}>
        Browse Files
      </button>

      <input
        ref={inputRef}
        type="file"
        className="upload-box__input"
        onChange={handleInputChange}
        accept=".pdf,.docx,.txt"
      />
    </div>
  )
}

export default UploadBox
