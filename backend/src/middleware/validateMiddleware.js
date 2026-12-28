import { ApiError } from '../utils/apiError.js';

export function validateBody(schema, errorMessage = 'Invalid request payload.') {
  return function validate(req, _res, next) {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      next(new ApiError(400, errorMessage, 'VALIDATION_ERROR'));
      return;
    }
    req.validatedBody = parsed.data;
    next();
  };
}
