const FILE_TYPE_MAP = {
  'application/pdf': 'pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
  'text/plain': 'txt'
};

const EXTENSION_MAP = {
  pdf: '.pdf',
  docx: '.docx',
  txt: '.txt'
};

const TEXT_MIME_TYPE = 'text/plain';

function getInputTypeFromMime(mimeType) {
  return FILE_TYPE_MAP[mimeType] || null;
}

function getExtension(inputType) {
  return EXTENSION_MAP[inputType] || null;
}

module.exports = {
  FILE_TYPE_MAP,
  EXTENSION_MAP,
  TEXT_MIME_TYPE,
  getInputTypeFromMime,
  getExtension
};
