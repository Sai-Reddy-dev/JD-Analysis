// Parses and validates Gemini responses into a normalized analysis object.
// This layer removes Markdown fences, parses JSON safely, and fills defaults.

function normalizeAnalysis(rawPayload) {
  if (!rawPayload || typeof rawPayload !== 'string') {
    const error = new Error('Invalid AI response format.');
    error.statusCode = 502;
    error.code = 'INVALID_AI_RESPONSE';
    throw error;
  }

  let candidate = rawPayload.trim();
  candidate = candidate.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```$/i, '').trim();

  let parsed;
  try {
    parsed = JSON.parse(candidate);
  } catch (error) {
    const wrappedError = new Error('AI response could not be parsed as JSON.');
    wrappedError.statusCode = 502;
    wrappedError.code = 'INVALID_AI_RESPONSE';
    wrappedError.details = error.message;
    throw wrappedError;
  }

  const defaults = {
    role: '',
    company: '',
    experience: '',
    location: '',
    employmentType: '',
    summary: '',
    skills: [],
    keywords: [],
    responsibilities: [],
    preferredSkills: [],
    technicalStack: [],
    softSkills: [],
    education: [],
    certifications: [],
    interviewTopics: [],
    resumeTips: [],
    statistics: {},
    metadata: {}
  };

  const normalized = {
    ...defaults,
    ...parsed,
    skills: Array.isArray(parsed.skills) ? parsed.skills : defaults.skills,
    keywords: Array.isArray(parsed.keywords) ? parsed.keywords : defaults.keywords,
    responsibilities: Array.isArray(parsed.responsibilities) ? parsed.responsibilities : defaults.responsibilities,
    preferredSkills: Array.isArray(parsed.preferredSkills) ? parsed.preferredSkills : defaults.preferredSkills,
    technicalStack: Array.isArray(parsed.technicalStack) ? parsed.technicalStack : defaults.technicalStack,
    softSkills: Array.isArray(parsed.softSkills) ? parsed.softSkills : defaults.softSkills,
    education: Array.isArray(parsed.education) ? parsed.education : defaults.education,
    certifications: Array.isArray(parsed.certifications) ? parsed.certifications : defaults.certifications,
    interviewTopics: Array.isArray(parsed.interviewTopics) ? parsed.interviewTopics : defaults.interviewTopics,
    resumeTips: Array.isArray(parsed.resumeTips) ? parsed.resumeTips : defaults.resumeTips
  };

  return normalized;
}

module.exports = {
  normalizeAnalysis
};
