import { GoogleGenAI } from '@google/genai';
import { env } from '../../config/env.js';
import { ApiError } from '../../utils/apiError.js';

let clientInstance = null;
let cachedKey = '';

export function getGeminiClient() {
  const apiKey = env.geminiApiKey;
  if (!apiKey) {
    throw new ApiError(
      500,
      'GEMINI_API_KEY is not configured. Add it in AI Studio Secrets (or in backend/.env for local runs) and restart the server.',
      'MISSING_API_KEY',
    );
  }
  if (!clientInstance || cachedKey !== apiKey) {
    clientInstance = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
    cachedKey = apiKey;
  }
  return clientInstance;
}

export function mapGeminiError(err) {
  if (err instanceof ApiError) return err;
  const rawMessage = err instanceof Error ? err.message : 'Unexpected server error';

  if (err?.status === 429 || rawMessage.includes('429') || rawMessage.includes('RESOURCE_EXHAUSTED')) {
    return new ApiError(
      429,
      'AI rate limit or quota reached. Please wait a moment or check your billing plan in Settings > Secrets.',
      'GEMINI_RATE_LIMIT',
    );
  }
  if (
    rawMessage.includes('API_KEY_INVALID') ||
    rawMessage.includes('API key not valid') ||
    err?.status === 400
  ) {
    return new ApiError(
      400,
      rawMessage.includes('API_KEY_INVALID') || rawMessage.includes('API key not valid')
        ? 'Your GEMINI_API_KEY appears invalid. Please update it in Settings > Secrets.'
        : rawMessage,
      'GEMINI_BAD_REQUEST',
    );
  }
  if (err?.status === 403 || rawMessage.includes('403') || rawMessage.includes('PERMISSION_DENIED')) {
    return new ApiError(
      403,
      'Gemini API access was denied. Please verify your GEMINI_API_KEY in Settings > Secrets.',
      'GEMINI_FORBIDDEN',
    );
  }
  if (err?.status === 404 || rawMessage.includes('NOT_FOUND')) {
    return new ApiError(404, 'The requested AI model endpoint was not found.', 'GEMINI_NOT_FOUND');
  }
  if (err instanceof SyntaxError) {
    return new ApiError(502, 'The AI assistant returned an unreadable response. Please try again.', 'GEMINI_PARSE_ERROR');
  }

  return new ApiError(500, rawMessage, 'GEMINI_ERROR');
}
