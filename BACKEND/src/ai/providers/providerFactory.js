const { GeminiProvider } = require('./gemini/geminiProvider');

function getProvider(providerName, config = {}) {
  const normalizedName = (providerName || '').toLowerCase();

  if (!normalizedName) {
    const error = new Error('A provider name is required.');
    error.statusCode = 400;
    error.code = 'MISSING_PROVIDER';
    throw error;
  }

  if (normalizedName === 'gemini') {
    return new GeminiProvider({
      apiKey: config.apiKey || process.env.GEMINI_API_KEY,
      modelName: config.modelName || process.env.MODEL_NAME
    });
  }

  const supportedProviders = ['openai', 'claude'];
  if (supportedProviders.includes(normalizedName)) {
    const error = new Error(`Provider '${providerName}' is not implemented yet.`);
    error.statusCode = 501;
    error.code = 'PROVIDER_NOT_IMPLEMENTED';
    throw error;
  }

  const error = new Error(`Unsupported provider: ${providerName}`);
  error.statusCode = 400;
  error.code = 'UNSUPPORTED_PROVIDER';
  throw error;
}

module.exports = {
  getProvider
};
