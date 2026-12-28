import { ApiError } from '../utils/apiError.js';

export function validateBody(schema, errorMessage = 'Invalid request payload.') {
  return function validate(req, _res, next) {
    const parsed = schema.safeParse(req.body ?? {});
    if (!parsed.success) {
      const firstIssue = parsed.error.issues?.[0];
      const fieldPath = firstIssue?.path?.length ? firstIssue.path.join('.') : '';
      const detail = firstIssue
        ? `${errorMessage}${fieldPath ? ` (${fieldPath}: ${firstIssue.message})` : ` (${firstIssue.message})`}`
        : errorMessage;
      next(new ApiError(400, detail, 'VALIDATION_ERROR'));
      return;
    }
    req.validatedBody = parsed.data;
    next();
  };
}
