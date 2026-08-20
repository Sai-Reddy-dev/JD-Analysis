// models/analysisModel.js
// -------------------------------------------------------------
// The analysis model — the contract between the frontend and the
// backend. Both sides must agree on this shape.
//
// When the real backend is ready, its JSON response should match
// `defaultAnalysis` (or include a superset of it). The frontend
// reads fields defensively (with fallbacks), so extra fields are
// fine and missing fields degrade gracefully.
//
// Helper functions here validate and normalize any analysis object
// so the UI never crashes on a partial / malformed response.
// -------------------------------------------------------------

// The canonical empty analysis. Used as a fallback when the backend
// returns nothing or the user has no saved analysis.
export const emptyAnalysis = {
  role: '',
  company: '',
  experience: '',
  location: '',

  skills: [],
  keywords: [],
  responsibilities: [],
  preferredSkills: [],

  technicalStack: {
    languages: [],
    frameworks: [],
    libraries: [],
    cloud: [],
    databases: [],
    devOps: [],
  },

  softSkills: [],
  interviewTopics: [],
  resumeTips: [],

  // Metadata shown in the dashboard header.
  metadata: {
    analysisDate: null,
    documentType: null, // 'file' | 'text'
    filename: null,
  },
}

// Coerce any value into an array. Accepts arrays, null/undefined,
// or a single string (split on commas for convenience).
function toArray(value) {
  if (Array.isArray(value)) return value
  if (value == null) return []
  if (typeof value === 'string') return value.split(',').map((s) => s.trim()).filter(Boolean)
  return []
}

// Ensure a technicalStack object has every expected category array.
function normalizeTechStack(stack) {
  const base = emptyAnalysis.technicalStack
  if (Array.isArray(stack)) {
    return {
      ...base,
      languages: toArray(stack),
    }
  }
  if (!stack || typeof stack !== 'object') return { ...base }
  return {
    languages: toArray(stack.languages),
    frameworks: toArray(stack.frameworks),
    libraries: toArray(stack.libraries),
    cloud: toArray(stack.cloud),
    databases: toArray(stack.databases),
    devOps: toArray(stack.devOps),
  }
}

// Normalize a metadata object, falling back to emptyAnalysis values.
function normalizeMetadata(meta) {
  const base = emptyAnalysis.metadata
  if (!meta || typeof meta !== 'object') return { ...base }
  return {
    analysisDate: meta.analysisDate ?? base.analysisDate,
    documentType: meta.documentType ?? base.documentType,
    filename: meta.filename ?? base.filename,
  }
}

// Validate and normalize an arbitrary analysis object into the shape
// the UI expects. This is the single entry point for any backend
// response — call this before handing data to components.
export function normalizeAnalysis(raw) {
  if (!raw || typeof raw !== 'object') return { ...emptyAnalysis }

  return {
    role: raw.role ?? '',
    company: raw.company ?? '',
    experience: raw.experience ?? '',
    location: raw.location ?? '',

    skills: toArray(raw.skills),
    keywords: toArray(raw.keywords),
    responsibilities: toArray(raw.responsibilities),
    preferredSkills: toArray(raw.preferredSkills),

    // Accept either `technicalStack` (preferred) or legacy `techStack`.
    technicalStack: normalizeTechStack(raw.technicalStack ?? raw.techStack),

    softSkills: toArray(raw.softSkills),
    interviewTopics: toArray(raw.interviewTopics ?? raw.interview),
    resumeTips: toArray(raw.resumeTips),

    // Accept either `metadata` (preferred) or legacy top-level fields.
    metadata: normalizeMetadata(
      raw.metadata ?? {
        analysisDate: raw.analysisDate,
        documentType: raw.documentType,
        filename: raw.filename,
      },
    ),
  }
}

// True when an analysis has at least one populated content field.
// Used to decide whether to show the dashboard or the empty state.
export function hasContent(analysis) {
  if (!analysis) return false
  return (
    analysis.skills.length > 0 ||
    analysis.keywords.length > 0 ||
    analysis.responsibilities.length > 0 ||
    Boolean(analysis.role) ||
    Boolean(analysis.company)
  )
}
