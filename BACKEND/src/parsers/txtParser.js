// Placeholder parser for TXT file reading.
// This module reads plain text files from the temporary upload path.

const fs = require('fs').promises;

async function parse(requestContext) {
  if (!requestContext || !requestContext.tempPath) {
    throw new Error('TXT parser requires a temporary file path.');
  }

  try {
    const text = await fs.readFile(requestContext.tempPath, 'utf8');

    return {
      text,
      metadata: {
        parser: 'txt',
        characters: text.length,
        extractedSuccessfully: true,
        warnings: []
      }
    };
  } catch (error) {
    const wrappedError = new Error('Unable to read the TXT file.');
    wrappedError.statusCode = 400;
    wrappedError.code = 'TXT_EXTRACTION_FAILED';
    wrappedError.details = error.message;
    throw wrappedError;
  }
}

module.exports = {
  parse
};
