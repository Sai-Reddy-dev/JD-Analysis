// Cleans extracted plain text while preserving paragraph structure and
// meaningful punctuation. This layer is intentionally focused on formatting.

function normalizeLineEndings(text) {
  return text.replace(/\r\n?/g, '\n');
}

function collapseRepeatedSpaces(text) {
  return text.replace(/[ \t]+/g, ' ');
}

function collapseExcessiveBlankLines(text) {
  return text.replace(/\n{3,}/g, '\n\n');
}

function removeInvisibleCharacters(text) {
  return text.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
}

function cleanText(text) {
  if (typeof text !== 'string') {
    throw new Error('Text cleaner expected a string input.');
  }

  const normalized = normalizeLineEndings(text);
  const withoutInvisible = removeInvisibleCharacters(normalized);
  const trimmed = withoutInvisible.trim();
  const singleSpaced = collapseRepeatedSpaces(trimmed);
  const blankLinesCollapsed = collapseExcessiveBlankLines(singleSpaced);

  return blankLinesCollapsed.trim();
}

module.exports = {
  cleanText
};
