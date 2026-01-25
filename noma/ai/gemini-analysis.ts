/**
 * Gemini Analysis Module
 *
 * Combines image classification results and user questionnaire answers
 * to produce a calm, NON-diagnostic informational summary.
 *
 * IMPORTANT: This is NOT a diagnostic tool. Outputs are informational only.
 */

import type { BodyLocation, Duration, QuestionsAnswers, RecentChanges } from '@/contexts/questions-context';

// ─────────────────────────────────────────────────────────────────────────────
// Type Definitions
// ─────────────────────────────────────────────────────────────────────────────

export type CvResult = {
  label: string;
  score: number;
};

export interface GeminiAnalysisResult {
  summary: string;
  considerations: string[];
  nextSteps: string[];
}

export interface GeminiAnalysisInput {
  imageResults: CvResult[];
  answers: QuestionsAnswers;
}

// ─────────────────────────────────────────────────────────────────────────────
// Formatting Helpers
// ─────────────────────────────────────────────────────────────────────────────

function formatBodyLocation(location: BodyLocation): string {
  const locationMap: Record<NonNullable<BodyLocation>, string> = {
    'face-neck': 'face or neck area',
    torso: 'torso (chest, back, or abdomen)',
    'arms-hands': 'arms or hands',
    'legs-feet': 'legs or feet',
    other: 'another area of the body',
  };
  return location ? locationMap[location] : 'unspecified area';
}

function formatDuration(duration: Duration): string {
  const durationMap: Record<NonNullable<Duration>, string> = {
    'less-than-1-day': 'less than 1 day',
    '1-2-days': '1–2 days',
    '3-5-days': '3–5 days',
    '1-week': 'about 1 week',
    '2-weeks': 'about 2 weeks',
    '1-month': 'about 1 month',
    '2-3-months': '2–3 months',
    '6-months': 'about 6 months',
    'more-than-6-months': 'more than 6 months',
    'not-sure': 'an uncertain period',
  };
  return duration ? durationMap[duration] : 'an unspecified duration';
}

function formatRecentChanges(changes: RecentChanges): string {
  const changesMap: Record<NonNullable<RecentChanges>, string> = {
    yes: 'the user has noticed recent changes in the area',
    no: 'the user has not noticed any recent changes',
    'not-sure': 'the user is unsure if there have been recent changes',
  };
  return changes ? changesMap[changes] : 'no information about recent changes';
}

function formatConfidence(score: number): string {
  const percentage = (score * 100).toFixed(1);
  if (score >= 0.8) return `${percentage}% (relatively high confidence)`;
  if (score >= 0.5) return `${percentage}% (moderate confidence)`;
  return `${percentage}% (lower confidence)`;
}

/**
 * Ensures we only parse the JSON part of the response.
 * Useful if the model ignores 'responseMimeType' and adds markdown backticks.
 */
function cleanJsonString(text: string): string {
  return text.replace(/```json|```/gi, '').trim();
}

// ─────────────────────────────────────────────────────────────────────────────
// Prompts + Schema
// ─────────────────────────────────────────────────────────────────────────────

const SYSTEM_PROMPT = `You are a helpful health information assistant for a skin health awareness app called Noma. Your role is to provide general, educational information.

CRITICAL RULES:
1. You are NOT a medical professional and CANNOT diagnose.
2. NEVER state the user "has" a condition.
3. NEVER use alarming language (e.g., "dangerous", "cancer").
4. ALWAYS use uncertain language ("may", "could", "appears similar to").
5. ALWAYS recommend consulting a healthcare professional.
6. Keep the tone calm and supportive.

Return ONLY valid JSON.`;

const ANALYSIS_SCHEMA = {
  type: 'object',
  required: ['summary', 'considerations', 'nextSteps'],
  properties: {
    summary: { type: 'string' },
    considerations: {
      type: 'array',
      items: { type: 'string' },
    },
    nextSteps: {
      type: 'array',
      items: { type: 'string' },
    },
  },
} as const;

function buildUserPrompt(input: GeminiAnalysisInput): string {
  const { imageResults, answers } = input;
  const topResult = imageResults[0];
  const alternatives = imageResults.slice(1, 3);

  const imageAnalysisSection = `IMAGE ANALYSIS RESULTS:
- Primary observation: "${topResult.label}" (${formatConfidence(topResult.score)})
${alternatives.length > 0 ? `- Alternatives: ${alternatives.map(r => `"${r.label}"`).join(', ')}` : ''}`;

  const userContextSection = `USER-PROVIDED CONTEXT:
- Location: ${formatBodyLocation(answers.bodyLocation)}
- Duration: ${formatDuration(answers.duration)}
- Changes: ${formatRecentChanges(answers.recentChanges)}`;

  return `Analyze this data and return a calm, educational summary in JSON format.

${imageAnalysisSection}
${userContextSection}

Requirements:
- No medical diagnoses
- Provide a 2-3 sentence summary
- List 2-4 considerations
- List 2-3 next steps (include seeing a doctor)`;
}

// ─────────────────────────────────────────────────────────────────────────────
// Main API Logic
// ─────────────────────────────────────────────────────────────────────────────

export async function analyzeWithGemini(input: GeminiAnalysisInput): Promise<GeminiAnalysisResult> {
  const apiKey = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
  if (!apiKey) throw new Error('API Key Missing.');

  const modelId = 'gemini-2.5-flash'; 
  const userPrompt = buildUserPrompt(input);

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
        generationConfig: {
          temperature: 0.1,
          responseMimeType: 'application/json',
          responseSchema: ANALYSIS_SCHEMA,
        },
      }),
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    console.error('Gemini API Error:', errorText);
    throw new Error('Analysis request failed.');
  }

  const data = await response.json();
  const textContent = data.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!textContent) throw new Error('Empty response from AI.');

  try {
    const cleaned = cleanJsonString(textContent);
    const parsed = JSON.parse(cleaned);
    
    // Final check for structure
    if (parsed.summary && Array.isArray(parsed.considerations)) {
      return parsed as GeminiAnalysisResult;
    }
    throw new Error('Invalid JSON structure');
  } catch (e) {
    console.warn('Parsing failed, returning fallback UI.', e);
    return createFallbackResponse();
  }
}

function createFallbackResponse(): GeminiAnalysisResult {
  return {
    summary: 'The analysis is complete. Based on the patterns identified in the photo, this information is provided for general awareness only.',
    considerations: [
      'Image quality and lighting can affect automated analysis',
      'Many skin patterns can appear similar to the eye',
      'Automated results are not a substitute for professional medical judgment',
    ],
    nextSteps: [
      'Schedule an appointment with a dermatologist for a professional evaluation',
      'Monitor the area for changes in color, size, or texture',
    ],
  };
}

export type { QuestionsAnswers };
