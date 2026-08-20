const { getInputTypeFromMime } = require('../constants/fileTypes');

function validateAnalyzePayload(req) {
  const hasFile = Boolean(req.file);
  const hasText = typeof req.body?.text === 'string' && req.body.text.trim().length > 0;

  if (!hasFile && !hasText) {
    const error = new Error('Please provide either a file upload or pasted text.');
    error.statusCode = 400;
    error.code = 'MISSING_INPUT';
    throw error;
  }

  if (hasFile && hasText) {
    const error = new Error('Please provide either a file or text, not both.');
    error.statusCode = 400;
    error.code = 'INVALID_INPUT_COMBINATION';
    throw error;
  }

  if (hasFile) {
    const inputType = getInputTypeFromMime(req.file.mimetype);
    if (!inputType) {
      const error = new Error('Unsupported file type. Only PDF, DOCX, and TXT files are allowed.');
      error.statusCode = 400;
      error.code = 'UNSUPPORTED_FILE_TYPE';
      throw error;
    }
  }

  return {
    hasFile,
    hasText
  };
}

module.exports = {
  validateAnalyzePayload
};
