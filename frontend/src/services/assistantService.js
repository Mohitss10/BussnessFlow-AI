import { apiRequest } from './api.js';

export async function sendAssistantChat({ message, history, context }) {
  return apiRequest('/api/assistant/chat', {
    method: 'POST',
    body: { message, history, context },
  });
}

export async function fetchAssistantInsights({ context }) {
  return apiRequest('/api/assistant/insights', {
    method: 'POST',
    body: { context },
  });
}

export async function checkBackendHealth() {
  return apiRequest('/api/health', { method: 'GET' });
}
