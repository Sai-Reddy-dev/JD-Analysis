# Frontend–Backend Contract

This document describes the API the frontend expects from the
Node.js + Express backend. The frontend is already wired to call
these endpoints through `src/services/jobAnalyzerService.js`; when
the backend is ready, only that service file needs real `fetch()`
calls — no component changes are required.

## Configuration

The backend URL is read from the `VITE_API_URL` environment
variable (see `.env.example`). It is never hardcoded in components.

```
VITE_API_URL=http://localhost:5000   # local dev
VITE_API_URL=https://api.example.com  # production
```

## Endpoints

### `POST /analyze`

Analyzes a job description and returns structured AI output.

**Request**

Multipart form-data when a file is uploaded:

| field | type   | required | description                |
|-------|--------|----------|----------------------------|
| file  | File   | yes*     | PDF, DOCX, or TXT (max 10MB) |
| text  | string | yes*     | Raw job description text    |

\* Exactly one of `file` or `text` is provided. The frontend sends
`inputType: 'file'` or `inputType: 'text'` to indicate which.

**Response** — `200 OK`

```json
{
  "role": "Software Engineer",
  "company": "Google",
  "experience": "2+ Years",
  "location": "Bangalore",
  "skills": ["React", "Node.js", "Docker"],
  "keywords": ["REST API", "Microservices", "Git"],
  "responsibilities": ["Design and develop web applications..."],
  "preferredSkills": ["Python", "Kubernetes"],
  "technicalStack": {
    "languages": ["JavaScript", "TypeScript"],
    "frameworks": ["React", "Node.js"],
    "libraries": ["Redux", "GraphQL"],
    "cloud": ["AWS", "Docker"],
    "databases": ["PostgreSQL", "Redis"],
    "devOps": ["CI/CD", "GitHub Actions"]
  },
  "softSkills": ["Communication", "Leadership"],
  "interviewTopics": ["React", "System Design"],
  "resumeTips": ["Highlight React projects..."],
  "metadata": {
    "analysisDate": "2026-07-28T12:00:00.000Z",
    "documentType": "file",
    "filename": "jd.pdf"
  }
}
```

The frontend normalizes the response via
`normalizeAnalysis()` in `src/models/analysisModel.js`, so extra
fields are ignored and missing fields default to empty arrays /
strings.

**Error responses**

| status | type              | meaning                          |
|--------|-------------------|----------------------------------|
| 400    | invalid_response  | Malformed request / bad file     |
| 413    | unsupported_file  | File too large (>10MB)           |
| 415    | unsupported_file  | Unsupported file type            |
| 500    | server            | Internal server error            |
| 504    | timeout           | AI processing timed out          |

The frontend maps these to user-friendly messages via
`src/utils/apiError.js` and never shows raw technical errors.

---

### `GET /health`

Returns the backend status. Used by the navbar connection
indicator (polled every 30s by `useApiStatus`).

**Response** — `200 OK`

```json
{
  "status": "online",
  "version": "1.0.0"
}
```

If the request fails or times out, the indicator shows "Offline".

---

## Cancellation

The frontend sends an `AbortSignal` with every request. When the
user clicks Cancel in the loading overlay, the signal is aborted.
The backend should detect the aborted request and stop processing.

## Future endpoints (not yet called)

The frontend architecture supports these without changes — they
would be added to `jobAnalyzerService.js` as new functions:

- `POST /match-resume` — resume matching score
- `GET /analyses` — list saved analyses (history page)
- `POST /cover-letter` — cover letter generation
- `GET /ats-score` — ATS compatibility score
