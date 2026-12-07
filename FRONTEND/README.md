# JD Analysis Frontend

React and Vite frontend for the AI Job Description Analyzer.

## Prerequisites

- Node.js 18 or newer
- npm
- A running backend API

## Setup

```bash
cd FRONTEND
npm install
cp .env.example .env
npm run dev
```

The frontend is available at the URL printed by Vite, typically
`http://localhost:5173`.

## Environment

| Variable | Description | Example |
|---|---|---|
| `VITE_API_BASE_URL` | Backend API base URL, including the API prefix | `http://localhost:5000/api/v1` |

Copy `.env.example` to `.env` and update the value for your backend.

## Scripts

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run preview  # Preview the production build
npm run lint     # Run ESLint
```

## API Contract

See [frontend-backend-contract.md](./docs/frontend-backend-contract.md) for
request and response details.
