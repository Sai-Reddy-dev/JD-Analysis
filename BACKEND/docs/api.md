# API Documentation

## Current endpoints

### GET /api/v1/health

Returns the current health status of the backend.

Example response:

```json
{
  "success": true,
  "status": "healthy",
  "version": "v1",
  "environment": "development",
  "uptime": "0.50s",
  "timestamp": "2026-07-28T00:00:00.000Z",
  "message": "Backend is running successfully."
}
```

### POST /api/v1/analyze

Accepts either an uploaded file or pasted text, extracts and cleans the content, prepares an AI-ready package, and sends it to the configured Gemini provider.

Accepted file formats:
- PDF
- DOCX
- TXT

Text requirements:
- Minimum length: 100 characters
- Maximum length: 100000 characters
- Maximum file size: 10 MB

Example success response:

```json
{
  "success": true,
  "message": "Text extracted successfully.",
  "extractedText": "...",
  "metadata": {
    "parser": "txt",
    "characters": 101,
    "extractedSuccessfully": true,
    "warnings": []
  },
  "statistics": {
    "characterCount": 101,
    "wordCount": 18,
    "lineCount": 1,
    "paragraphCount": 1,
    "estimatedTokenCount": 26,
    "exceedsFutureAiLimits": false
  },
  "aiInputReady": true
}
```

## Future endpoints

- GET /api/v1/history
- POST /api/v1/resume
