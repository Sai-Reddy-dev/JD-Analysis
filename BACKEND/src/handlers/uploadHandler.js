const path = require('path');
const { getInputTypeFromMime, getExtension } = require('../constants/fileTypes');

// Handles uploaded files and prepares a normalized request context.
// This layer is intentionally limited to validation, metadata preparation,
// and temporary file staging for future parsing.
async function handleUploadFile(file, options = {}) {
  if (!file) {
    const error = new Error('No file was uploaded.');
    error.statusCode = 400;
    error.code = 'MISSING_FILE';
    throw error;
  }

  const inputType = getInputTypeFromMime(file.mimetype);
  if (!inputType) {
    const error = new Error('Unsupported file type. Only PDF, DOCX, and TXT files are allowed.');
    error.statusCode = 400;
    error.code = 'UNSUPPORTED_FILE_TYPE';
    throw error;
  }

  const maxSizeBytes = options.maxSizeBytes || 10 * 1024 * 1024;
  if (file.size > maxSizeBytes) {
    const error = new Error('File is too large. Maximum size is 10 MB.');
    error.statusCode = 413;
    error.code = 'FILE_TOO_LARGE';
    throw error;
  }

  const extension = path.extname(file.originalname).toLowerCase();
  const expectedExtension = getExtension(inputType);
  if (extension !== expectedExtension) {
    const error = new Error(`File extension does not match the expected ${expectedExtension} format.`);
    error.statusCode = 400;
    error.code = 'INVALID_FILE_EXTENSION';
    throw error;
  }

  const requestContext = {
    inputType,
    source: 'file',
    filename: file.filename,
    mimeType: file.mimetype,
    tempPath: file.path,
    size: file.size,
    content: null
  };

  return requestContext;
}

module.exports = {
  handleUploadFile
};
