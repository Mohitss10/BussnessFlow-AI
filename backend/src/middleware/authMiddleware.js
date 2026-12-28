import { verifyFirebaseIdToken } from '../integrations/firebase/firebaseAuth.js';
import { ApiError } from '../utils/apiError.js';

export async function requireAuth(req, _res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      throw new ApiError(401, 'Please sign in to access this resource.', 'AUTH_REQUIRED');
    }
    const token = authHeader.slice(7).trim();
    const user = await verifyFirebaseIdToken(token);
    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
}
