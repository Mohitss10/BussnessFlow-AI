import { ApiError } from '../utils/apiError.js';

export function notFoundMiddleware(req, _res, next) {
  next(new ApiError(404, `API endpoint not found: ${req.method} ${req.originalUrl}`, 'NOT_FOUND'));
}
