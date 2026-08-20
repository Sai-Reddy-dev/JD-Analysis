// Placeholder parser for PDF text extraction.
// This module extracts text from a PDF request context when the
// underlying document is available in the temporary upload path.

const fs = require('fs').promises;
const pdf = require('pdf-parse');

async function parse(requestContext) {
  if (!requestContext || !requestContext.tempPath) {
    throw new Error('PDF parser requires a temporary file path.');
  }

  try {
    const fileBuffer = await fs.readFile(requestContext.tempPath);
    const parsed = await pdf(fileBuffer);

    return {
      text: parsed.text || '',
      metadata: {
        parser: 'pdf',
        characters: parsed.text ? parsed.text.length : 0,
        extractedSuccessfully: true,
        warnings: []
      }
    };
  } catch (error) {
    const wrappedError = new Error('Unable to extract text from the PDF file.');
    wrappedError.statusCode = 400;
    wrappedError.code = 'PDF_EXTRACTION_FAILED';
    wrappedError.details = error.message;
    throw wrappedError;
  }
}

module.exports = {
  parse
};
