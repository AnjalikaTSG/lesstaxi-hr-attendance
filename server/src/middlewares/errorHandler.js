import { AppError } from '../errors/AppError.js';

export const errorHandler = (err, _req, res, _next) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ message: err.message, details: err.details });
  }
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue ?? {})[0] ?? 'value';
    const labels = { employeeId: 'Employee ID', email: 'Email', nic: 'NIC number' };
    const message = `${labels[field] ?? 'Value'} already exists`;
    return res.status(409).json({ message, details: [{ field, message }] });
  }
  if (err.name === 'CastError') return res.status(400).json({ message: 'Invalid ID' });
  if (err.type === 'entity.parse.failed') return res.status(400).json({ message: 'Invalid JSON' });

  console.error(err);
  return res.status(500).json({ message: 'Something went wrong' });
};
