const { GoogleGenAI } = require('@google/genai');

class GeminiProvider {
  constructor({ apiKey, modelName }) {
    if (!apiKey) {
      const error = new Error('Gemini API key is required.');
      error.statusCode = 400;
      error.code = 'MISSING_GEMINI_API_KEY';
      throw error;
    }

    this.client = new GoogleGenAI({ apiKey });
    this.modelName = modelName || 'gemini-3.6-flash';
  }

  async generate({ systemPrompt, userPrompt, document }) {
    try {
      const response = await this.client.models.generateContent({
        model: this.modelName,
        contents: userPrompt,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.2,
          maxOutputTokens: 4000
        }
      });

      const text = response?.text || response?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      if (!text) {
        const error = new Error('Gemini returned an empty response.');
        error.statusCode = 502;
        error.code = 'GEMINI_EMPTY_RESPONSE';
        throw error;
      }

      return text;
    } catch (error) {
      const wrappedError = new Error('Unable to complete Gemini analysis.');
      wrappedError.statusCode = error.statusCode || 502;
      wrappedError.code = error.code || 'GEMINI_REQUEST_FAILED';
      wrappedError.details = error.message;
      throw wrappedError;
    }
  }
}

module.exports = {
  GeminiProvider
};
