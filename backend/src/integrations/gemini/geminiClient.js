import { GoogleGenAI } from '@google/genai';
import { env } from '../../config/env.js';
import { ApiError } from '../../utils/apiError.js';

let clientInstance = null;

export function getGeminiClient() {
  if (!env.geminiApiKey) {
    throw new ApiError(500, 'GEMINI_API_KEY is not configured in Secrets.', 'MISSING_API_KEY');
  }
  if (!clientInstance) {
    clientInstance = new GoogleGenAI({
      apiKey: env.geminiApiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
  }
  return clientInstance;
}

export function mapGeminiError(err) {
  if (err instanceof ApiError) return err;
  const message = err instanceof Error ? err.message : 'Unexpected server error';
  const status =
    message.includes('429') || message.includes('RESOURCE_EXHAUSTED')
      ? 429
      : message.includes('403') || message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')
        ? 403
        : 500;
  return new ApiError(status, message, 'GEMINI_ERROR');
}
