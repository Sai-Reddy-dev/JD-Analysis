const pdfParser = require('./pdfParser');
const docxParser = require('./docxParser');
const txtParser = require('./txtParser');
const textParser = require('./textParser');

// Selects the correct parser based on the request context input type.
// Future flow:
// Request -> Parser Factory -> Parser -> Raw Text -> Cleaner -> AI Service
function getParser(requestContext) {
  const inputType = (requestContext?.inputType || '').toLowerCase();

  const parserMap = {
    pdf: pdfParser,
    docx: docxParser,
    txt: txtParser,
    text: textParser
  };

  const parser = parserMap[inputType];

  if (!parser) {
    const error = new Error(`Unsupported parser type: ${requestContext?.inputType}`);
    error.code = 'UNSUPPORTED_PARSER_TYPE';
    error.statusCode = 400;
    throw error;
  }

  return parser;
}

module.exports = {
  getParser
};
