export class AppError extends Error {
  constructor(message, statusCode = 500, details) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.details = details;
  }
}

export class ValidationError extends AppError {
  constructor(details) { super('Validation failed', 400, details); }
}
export class UnauthorizedError extends AppError {
  constructor(message = 'Please log in') { super(message, 401); }
}
export class ForbiddenError extends AppError {
  constructor(message = 'You do not have permission') { super(message, 403); }
}
export class NotFoundError extends AppError {
  constructor(message = 'Not found') { super(message, 404); }
}
export class ConflictError extends AppError {
  constructor(message) { super(message, 409); }
}
