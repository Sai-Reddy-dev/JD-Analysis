const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { validateAnalyzePayload } = require('../validators/inputValidator');
const { handleUploadFile } = require('../handlers/uploadHandler');
const { handleTextInput } = require('../handlers/textHandler');
const { getParser } = require('../parsers/parserFactory');
const { cleanText } = require('../cleaners/textCleaner');
const { buildAnalysisInput } = require('../ai/builders/analysisInputBuilder');
const { getProvider } = require('../ai/providers/providerFactory');
const { buildSystemPrompt, buildUserPrompt } = require('../prompts/jobAnalysisPrompt');
const { normalizeAnalysis } = require('../validators/analysisResponseValidator');

const uploadDir = path.join(__dirname, '../../uploads/temp');

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, uploadDir);
  },
  filename(req, file, cb) {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const extension = path.extname(file.originalname).toLowerCase();
    cb(null, `${file.fieldname}-${uniqueSuffix}${extension}`);
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024
  }
});

function uploadMiddleware(req, res, next) {
  upload.single('file')(req, res, (error) => {
    if (error) {
      if (error.code === 'LIMIT_FILE_SIZE') {
        const uploadError = new Error('File is too large. Maximum size is 10 MB.');
        uploadError.statusCode = 413;
        uploadError.code = 'FILE_TOO_LARGE';
        return next(uploadError);
      }

      return next(error);
    }

    next();
  });
}

function createAnalyzeController() {
  return async function analyze(req, res, next) {
    try {
      const { hasFile, hasText } = validateAnalyzePayload(req);

      let requestContext;

      if (hasFile) {
        requestContext = await handleUploadFile(req.file, {
          maxSizeBytes: 10 * 1024 * 1024
        });
      } else if (hasText) {
        requestContext = handleTextInput(req.body.text);
      }

      const parser = getParser(requestContext);
      const parsedResult = await parser.parse(requestContext);
      const cleanedText = cleanText(parsedResult.text);

      if (!cleanedText) {
        const error = new Error('No text could be extracted from the provided input.');
        error.statusCode = 400;
        error.code = 'EMPTY_EXTRACTED_TEXT';
        throw error;
      }

      const aiInput = buildAnalysisInput({
        extractedText: cleanedText,
        metadata: parsedResult.metadata,
        requestContext
      });

      const provider = getProvider('gemini', {
        apiKey: process.env.GEMINI_API_KEY,
        modelName: process.env.MODEL_NAME
      });

      const systemPrompt = buildSystemPrompt();
      const userPrompt = buildUserPrompt(aiInput);
      const rawResponse = await provider.generate({
        systemPrompt,
        userPrompt,
        document: aiInput.document
      });
      const analysis = normalizeAnalysis(rawResponse);

      res.status(200).json({
        success: true,
        analysis,
        metadata: {
          ...parsedResult.metadata,
          cleaned: true,
          aiInputReady: true
        }
      });
    } catch (error) {
      next(error);
    }
  };
}

module.exports = {
  uploadMiddleware,
  createAnalyzeController
};
