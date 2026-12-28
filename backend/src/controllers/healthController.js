import { env } from '../config/env.js';
import { getFirebaseServerStatus } from '../integrations/firebase/firebaseAuth.js';

export function getHealth(_req, res) {
  res.json({
    status: 'ok',
    hasKey: Boolean(env.geminiApiKey),
    firebase: getFirebaseServerStatus(),
  });
}
