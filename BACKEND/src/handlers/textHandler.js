const { TEXT_MIME_TYPE } = require('../constants/fileTypes');

// Handles pasted text input and prepares a normalized request context.
// The content is trimmed and normalized for future processing, but no
// parsing or business logic is performed here.
function handleTextInput(text, options = {}) {
  if (typeof text !== 'string') {
    const error = new Error('Text input must be provided as a string.');
    error.statusCode = 400;
    error.code = 'INVALID_TEXT_INPUT';
    throw error;
  }

  const normalizedText = text.replace(/\r\n/g, '\n').trim();

  if (!normalizedText) {
    const error = new Error('Text input cannot be empty.');
    error.statusCode = 400;
    error.code = 'EMPTY_TEXT';
    throw error;
  }

  const minLength = options.minLength || 100;
  const maxLength = options.maxLength || 100000;

  if (normalizedText.length < minLength) {
    const error = new Error(`Text is too short. Minimum length is ${minLength} characters.`);
    error.statusCode = 400;
    error.code = 'TEXT_TOO_SHORT';
    throw error;
  }

  if (normalizedText.length > maxLength) {
    const error = new Error(`Text is too long. Maximum length is ${maxLength} characters.`);
    error.statusCode = 413;
    error.code = 'TEXT_TOO_LONG';
    throw error;
  }

  return {
    inputType: 'text',
    source: 'textarea',
    filename: null,
    mimeType: TEXT_MIME_TYPE,
    tempPath: null,
    size: Buffer.byteLength(normalizedText, 'utf8'),
    content: normalizedText
  };
}

module.exports = {
  handleTextInput
};
