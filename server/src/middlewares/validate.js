import { ValidationError } from '../errors/AppError.js';

// Reusable for any route: pass in a Zod schema
export const validate = (schema) => (req, _res, next) => {
  const result = schema.safeParse(req.body ?? {});
  if (!result.success) {
    throw new ValidationError(
      result.error.issues.map((issue) => ({ field: issue.path.join('.'), message: issue.message })),
    );
  }
  req.body = result.data;
  next();
};
