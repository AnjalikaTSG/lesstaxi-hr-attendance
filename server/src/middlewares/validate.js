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

// Express 5 does not allow replacing req.query, so the clean values go in res.locals
export const validateQuery = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.query);
  if (!result.success) {
    throw new ValidationError(
      result.error.issues.map((issue) => ({ field: issue.path.join('.'), message: issue.message })),
    );
  }
  res.locals.query = result.data;
  next();
};
