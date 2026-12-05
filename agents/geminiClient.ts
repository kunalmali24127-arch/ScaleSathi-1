import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY || '';

export const ai = new GoogleGenAI({
  apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Primary model for fast, capable reasoning and grounding
export const PRIMARY_MODEL = 'gemini-3.5-flash-lite';
export const FALLBACK_MODEL = 'gemini-4-hydrogen';

/**
 * Safely extracts JSON from an LLM response string, stripping markdown code fences
 */
export function extractJsonFromText<T>(rawText: string, fallback: T): T {
  if (!rawText) return fallback;

  // 1. Try stripping markdown blocks ```json ... ``` or ``` ... ```
  let cleaned = rawText.trim();
  const jsonBlockRegex = /```(?:json)?\s*([\s\S]*?)\s*```/i;
  const match = cleaned.match(jsonBlockRegex);
  if (match && match[1]) {
    cleaned = match[1].trim();
  }

  // 2. Try parsing the direct cleaned string
  try {
    return JSON.parse(cleaned) as T;
  } catch {
    // Continue to substring extraction
  }

  // 3. Find outermost { ... } or [ ... ]
  try {
    const firstBrace = cleaned.indexOf('{');
    const firstBracket = cleaned.indexOf('[');
    let startIdx = -1;
    let endIdx = -1;

    if (firstBrace !== -1 && (firstBracket === -1 || firstBrace < firstBracket)) {
      startIdx = firstBrace;
      endIdx = cleaned.lastIndexOf('}');
    } else if (firstBracket !== -1) {
      startIdx = firstBracket;
      endIdx = cleaned.lastIndexOf(']');
    }

    if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
      const candidate = cleaned.slice(startIdx, endIdx + 1);
      return JSON.parse(candidate) as T;
    }
  } catch (err) {
    console.warn('Failed to parse JSON candidate from text:', err);
  }

  return fallback;
}
