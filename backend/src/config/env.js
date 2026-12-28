import dotenv from 'dotenv';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const ROOT_DIR = path.resolve(__dirname, '..', '..', '..');
export const FRONTEND_DIR = path.resolve(ROOT_DIR, 'frontend');
export const FRONTEND_DIST_DIR = path.resolve(FRONTEND_DIR, 'dist');

// Load local .env files if present without overriding runtime/Secrets env vars
dotenv.config({ path: path.join(ROOT_DIR, '.env') });
dotenv.config({ path: path.join(ROOT_DIR, 'backend', '.env') });

function readFirebaseProjectId() {
  if (process.env.FIREBASE_PROJECT_ID) {
    return process.env.FIREBASE_PROJECT_ID.trim();
  }
  try {
    const configPath = path.join(ROOT_DIR, 'firebase-applet-config.json');
    if (fs.existsSync(configPath)) {
      const parsed = JSON.parse(fs.readFileSync(configPath, 'utf8'));
      if (parsed?.projectId) return String(parsed.projectId);
    }
  } catch {
    // Ignore malformed config file
  }
  return '';
}

export const env = {
  port: Number(process.env.PORT || 3000),
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction: process.env.NODE_ENV === 'production',
  serveFrontend: process.env.SERVE_FRONTEND !== 'false',
  appUrl: process.env.APP_URL || '',
  allowedOrigins: (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
  get geminiApiKey() {
    return (process.env.GEMINI_API_KEY || '').trim();
  },
  get firebaseProjectId() {
    return readFirebaseProjectId();
  },
  firebaseServiceAccount: process.env.FIREBASE_SERVICE_ACCOUNT || '',
  n8nWebhookUrl: process.env.N8N_WEBHOOK_URL || '',
  n8nWebhookSecret: process.env.N8N_WEBHOOK_SECRET || '',
};
