import { ApiError } from '../utils/apiError.js';

export function errorMiddleware(err, _req, res, _next) {
  if (err instanceof ApiError) {
    res.status(err.statusCode).json({
      error: err.message,
      code: err.code,
    });
    return;
  }

  console.error('Unhandled backend error:', err);
  res.status(500).json({
    error: 'Unexpected server error.',
    code: 'INTERNAL_ERROR',
  });
}
