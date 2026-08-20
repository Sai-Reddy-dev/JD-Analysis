# AI Job Description Analyzer Backend

This project provides the backend foundation for the AI Job Description Analyzer.

## Project goals

- Create a scalable Express.js backend structure
- Prepare API versioning and routing conventions
- Provide a secure, production-ready base for future features
- Keep the implementation simple, readable, and easy to extend

## Folder structure

- src/app.js - Express application setup
- src/config - Environment and middleware configuration
- src/routes - API route registration
- src/controllers - Request handlers
- src/services - Business logic layer placeholder
- src/middlewares - Reusable middleware
- src/validators - Input validation placeholder
- src/utils - Shared helpers
- src/constants - Shared constants
- src/prompts - Prompt templates placeholder
- uploads/ - Upload storage placeholder
- temp/ - Temporary file storage placeholder
- docs/ - API documentation

## Installation

```bash
npm install
```

## Run locally

```bash
npm run dev
```

The server will start on port 5000 by default.

## API versioning

All routes are mounted under:

```text
/api/v1
```

## Current endpoints

- GET /api/v1/health
- POST /api/v1/analyze

## Analyze input handling

The analyze endpoint accepts either an uploaded file or pasted text.

Supported uploads:
- PDF
- DOCX
- TXT

Text requirements:
- Minimum length: 100 characters
- Maximum length: 100000 characters

The endpoint validates the request, prepares a standardized request context, extracts text, cleans it, and prepares an AI-ready input package.

## AI preparation layer

The backend now includes a reusable preparation layer for future AI analysis.

It provides:
- Structured analysis input preparation
- Statistics such as character, word, line, and paragraph counts
- Prompt builder placeholders for future AI integrations
- A provider factory skeleton for future providers such as Gemini, OpenAI, and Claude

## Gemini setup

The backend is prepared to call Google's Gemini API for structured analysis.

Required environment variables:
- GEMINI_API_KEY
- MODEL_NAME

The values are loaded from the local .env file during startup.

## Future roadmap

- POST /api/v1/analyze
- GET /api/v1/history
- POST /api/v1/resume
- Authentication and authorization
- Database integration
- AI service integration
