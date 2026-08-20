// Builds a structured AI-ready input package from cleaned extracted text.
// This layer is intentionally limited to preparation and metadata assembly.
// No AI calls or external provider integration are performed here.

function buildAnalysisInput({ extractedText, metadata, requestContext }) {
  if (typeof extractedText !== 'string') {
    const error = new Error('Analysis input builder expected extracted text as a string.');
    error.statusCode = 400;
    error.code = 'INVALID_ANALYSIS_INPUT';
    throw error;
  }

  const trimmedText = extractedText.trim();
  if (!trimmedText) {
    const error = new Error('Cannot build AI input from empty text.');
    error.statusCode = 400;
    error.code = 'EMPTY_ANALYSIS_INPUT';
    throw error;
  }

  const lines = trimmedText.split(/\r?\n/);
  const paragraphs = trimmedText.split(/\n\s*\n/).filter(Boolean);
  const words = trimmedText.trim().split(/\s+/).filter(Boolean);
  const characters = trimmedText.length;

  const statistics = {
    characterCount: characters,
    wordCount: words.length,
    lineCount: lines.length,
    paragraphCount: paragraphs.length,
    estimatedTokenCount: Math.ceil(characters / 4),
    exceedsFutureAiLimits: characters > 200000
  };

  const document = {
    text: trimmedText,
    metadata: {
      parser: metadata?.parser || requestContext?.inputType || 'unknown',
      filename: requestContext?.filename || null,
      inputType: requestContext?.inputType || 'unknown',
      fileSize: requestContext?.size || null,
      extractionStatus: metadata?.extractedSuccessfully ? 'success' : 'failed',
      warnings: metadata?.warnings || [],
      timestamp: new Date().toISOString()
    }
  };

  const prompt = {
    systemPrompt: buildSystemPrompt(),
    userPrompt: buildUserPrompt({ document, statistics })
  };

  return {
    document,
    metadata: document.metadata,
    statistics,
    prompt
  };
}

function buildSystemPrompt() {
  return 'You will later receive job description text for AI analysis.';
}

function buildUserPrompt({ document, statistics }) {
  return [
    'Analyze the following job description text.',
    `Document length: ${statistics.characterCount} characters.`,
    `Word count: ${statistics.wordCount}.`,
    `Paragraph count: ${statistics.paragraphCount}.`,
    'Prepare a structured analysis result for future processing.',
    '',
    document.text
  ].join('\n');
}

module.exports = {
  buildAnalysisInput,
  buildSystemPrompt,
  buildUserPrompt
};
