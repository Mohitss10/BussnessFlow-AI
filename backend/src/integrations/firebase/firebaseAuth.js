import crypto from 'node:crypto';
import { env } from '../../config/env.js';
import { ApiError } from '../../utils/apiError.js';

const GOOGLE_JWKS_URL =
  'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';

let jwksCache = { keys: [], expiresAt: 0 };

function decodeBase64Url(segment) {
  return Buffer.from(segment, 'base64url');
}

async function fetchGooglePublicKeys(forceRefresh = false) {
  const now = Date.now();
  if (!forceRefresh && jwksCache.keys.length > 0 && now < jwksCache.expiresAt) {
    return jwksCache.keys;
  }

  const response = await fetch(GOOGLE_JWKS_URL);
  if (!response.ok) {
    throw new ApiError(503, 'Unable to fetch Firebase verification keys.', 'AUTH_KEYS_UNAVAILABLE');
  }

  const cacheControl = response.headers.get('cache-control') || '';
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/i);
  const ttlMs = maxAgeMatch ? Number(maxAgeMatch[1]) * 1000 : 3600 * 1000;

  const data = await response.json();
  const keys = Array.isArray(data?.keys) ? data.keys : [];
  jwksCache = { keys, expiresAt: now + Math.max(ttlMs, 60_000) };
  return keys;
}

export async function verifyFirebaseIdToken(idToken) {
  if (!idToken || typeof idToken !== 'string') {
    throw new ApiError(401, 'Missing authentication token.', 'AUTH_MISSING');
  }

  const parts = idToken.split('.');
  if (parts.length !== 3) {
    throw new ApiError(401, 'Malformed authentication token.', 'AUTH_INVALID');
  }

  const [headerB64, payloadB64, signatureB64] = parts;
  let header;
  let payload;
  try {
    header = JSON.parse(decodeBase64Url(headerB64).toString('utf8'));
    payload = JSON.parse(decodeBase64Url(payloadB64).toString('utf8'));
  } catch {
    throw new ApiError(401, 'Invalid token encoding.', 'AUTH_INVALID');
  }

  if (header?.alg !== 'RS256' || !header?.kid) {
    throw new ApiError(401, 'Unsupported token algorithm.', 'AUTH_INVALID');
  }

  const projectId = env.firebaseProjectId;
  if (!projectId) {
    throw new ApiError(500, 'Firebase project ID is not configured on the server.', 'AUTH_CONFIG_MISSING');
  }

  let keys = await fetchGooglePublicKeys(false);
  let jwk = keys.find((k) => k.kid === header.kid);
  if (!jwk) {
    keys = await fetchGooglePublicKeys(true);
    jwk = keys.find((k) => k.kid === header.kid);
  }
  if (!jwk) {
    throw new ApiError(401, 'Authentication key not recognized.', 'AUTH_INVALID_KEY');
  }

  const publicKey = crypto.createPublicKey({ key: jwk, format: 'jwk' });
  const signingInput = Buffer.from(`${headerB64}.${payloadB64}`);
  const signature = decodeBase64Url(signatureB64);

  const isSignatureValid = crypto.verify('RSA-SHA256', signingInput, publicKey, signature);
  if (!isSignatureValid) {
    throw new ApiError(401, 'Invalid authentication signature.', 'AUTH_INVALID_SIGNATURE');
  }

  const nowSec = Math.floor(Date.now() / 1000);
  const expectedIssuer = `https://securetoken.google.com/${projectId}`;

  if (payload.aud !== projectId) {
    throw new ApiError(401, 'Invalid token audience.', 'AUTH_INVALID_AUD');
  }
  if (payload.iss !== expectedIssuer) {
    throw new ApiError(401, 'Invalid token issuer.', 'AUTH_INVALID_ISS');
  }
  if (!payload.sub || typeof payload.sub !== 'string') {
    throw new ApiError(401, 'Invalid token subject.', 'AUTH_INVALID_SUB');
  }
  if (typeof payload.exp !== 'number' || payload.exp < nowSec - 30) {
    throw new ApiError(401, 'Authentication token has expired.', 'AUTH_EXPIRED');
  }

  return {
    uid: payload.sub,
    email: payload.email || '',
    emailVerified: Boolean(payload.email_verified),
    name: payload.name || '',
  };
}

export function getFirebaseServerStatus() {
  return {
    projectIdConfigured: Boolean(env.firebaseProjectId),
    serviceAccountConfigured: Boolean(env.firebaseServiceAccount),
  };
}
