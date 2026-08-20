// Placeholder parser for pasted text handling.
// This module passes pasted text through as-is so it can be cleaned
// later by the text cleaner without additional transformation.

async function parse(requestContext) {
  if (!requestContext || typeof requestContext.content !== 'string') {
    throw new Error('Text parser requires content in the request context.');
  }

  return {
    text: requestContext.content,
    metadata: {
      parser: 'text',
      characters: requestContext.content.length,
      extractedSuccessfully: true,
      warnings: []
    }
  };
}

module.exports = {
  parse
};
