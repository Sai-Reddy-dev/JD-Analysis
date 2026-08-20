// Placeholder parser for DOCX text extraction.
// This module extracts text from a DOCX request context when the
// underlying document is available in the temporary upload path.

const fs = require('fs').promises;
const mammoth = require('mammoth');

async function parse(requestContext) {
  if (!requestContext || !requestContext.tempPath) {
    throw new Error('DOCX parser requires a temporary file path.');
  }

  try {
    const fileBuffer = await fs.readFile(requestContext.tempPath);
    const result = await mammoth.extractRawText({ buffer: fileBuffer });

    return {
      text: result.value || '',
      metadata: {
        parser: 'docx',
        characters: result.value ? result.value.length : 0,
        extractedSuccessfully: true,
        warnings: result.messages || []
      }
    };
  } catch (error) {
    const wrappedError = new Error('Unable to extract text from the DOCX file.');
    wrappedError.statusCode = 400;
    wrappedError.code = 'DOCX_EXTRACTION_FAILED';
    wrappedError.details = error.message;
    throw wrappedError;
  }
}

module.exports = {
  parse
};
