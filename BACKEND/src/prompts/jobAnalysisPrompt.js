// Builds prompts for Gemini-based job description analysis.
// The model is instructed to return structured JSON only, without markdown fences.

function buildSystemPrompt() {
  return [
    'You are an expert job description analyst.',
    'Analyze the provided job description and return ONLY valid JSON.',
    'Do not include markdown fences, commentary, or extra text.',
    'Return a JSON object with the following fields:',
    'role, company, experience, location, employmentType, summary, skills, keywords, responsibilities, preferredSkills, technicalStack, softSkills, education, certifications, interviewTopics, resumeTips, statistics, metadata.'
  ].join(' ');
}

function buildUserPrompt(input) {
  if (!input || typeof input !== 'object') {
    throw new Error('Prompt builder expected an input object.');
  }

  const documentText = input.document?.text || '';
  const statistics = input.statistics || {};

  return JSON.stringify({
    documentText,
    statistics,
    instructions: {
      responseShape: 'json',
      requiredFields: [
        'role',
        'company',
        'experience',
        'location',
        'employmentType',
        'summary',
        'skills',
        'keywords',
        'responsibilities',
        'preferredSkills',
        'technicalStack',
        'softSkills',
        'education',
        'certifications',
        'interviewTopics',
        'resumeTips',
        'statistics',
        'metadata'
      ]
    }
  });
}

module.exports = {
  buildSystemPrompt,
  buildUserPrompt
};
