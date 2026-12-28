import { auth } from '../config/firebase.js';
import { clientEnv } from '../config/env.js';

export class ApiClientError extends Error {
  constructor(message, status, code) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.code = code;
  }
}

async function getAuthHeader(forceRefresh = false) {
  if (typeof auth.authStateReady === 'function') {
    await auth.authStateReady();
  }
  if (!auth.currentUser) return null;
  try {
    const token = await auth.currentUser.getIdToken(forceRefresh);
    return token ? `Bearer ${token}` : null;
  } catch {
    return null;
  }
}

export async function apiRequest(endpoint, options = {}, _retried = false) {
  const url = `${clientEnv.apiUrl}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;
  const headers = new Headers(options.headers || {});

  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  if (!headers.has('Authorization')) {
    const authHeader = await getAuthHeader(_retried);
    if (authHeader) {
      headers.set('Authorization', authHeader);
    }
  }

  let response;
  try {
    response = await fetch(url, {
      ...options,
      headers,
      body: options.body && typeof options.body !== 'string' ? JSON.stringify(options.body) : options.body,
    });
  } catch {
    throw new ApiClientError(
      'Unable to reach the backend server. Please check your connection and try again.',
      0,
      'NETWORK_ERROR',
    );
  }

  const isJson = (response.headers.get('content-type') || '').includes('application/json');
  const data = isJson ? await response.json().catch(() => ({})) : {};

  if (!response.ok) {
    if (
      !_retried &&
      response.status === 401 &&
      auth.currentUser &&
      (data?.code === 'AUTH_EXPIRED' || data?.code === 'AUTH_INVALID_KEY' || data?.code === 'AUTH_INVALID_SIGNATURE')
    ) {
      const refreshedHeaders = new Headers(options.headers || {});
      refreshedHeaders.delete('Authorization');
      return apiRequest(endpoint, { ...options, headers: refreshedHeaders }, true);
    }

    throw new ApiClientError(
      data?.error ||
        (response.status === 502 || response.status === 503 || response.status === 504
          ? 'The server is temporarily unavailable. Please try again shortly.'
          : `Request failed with status ${response.status}.`),
      response.status,
      data?.code || 'REQUEST_FAILED',
    );
  }

  return data;
}
