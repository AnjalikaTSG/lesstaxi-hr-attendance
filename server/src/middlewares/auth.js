import { ForbiddenError, UnauthorizedError } from '../errors/AppError.js';

export const createAuthenticate = ({ tokenService, userRepository }) => async (req, _res, next) => {
  const token = req.cookies?.token;
  if (!token) throw new UnauthorizedError();

  let payload;
  try {
    payload = tokenService.verify(token);
  } catch {
    throw new UnauthorizedError('Session expired, please log in again');
  }

  // Read the user every time, so deactivation takes effect immediately
  const user = await userRepository.findById(payload.sub);
  if (!user || !user.isActive || user.tokenVersion !== payload.ver) throw new UnauthorizedError();

  req.user = user;
  next();
};

export const requirePasswordChanged = (req, _res, next) => {
  if (req.user.mustChangePassword) throw new ForbiddenError('You must change your temporary password first');
  next();
};

export const authorize = (...roles) => (req, _res, next) => {
  if (!roles.includes(req.user.role)) throw new ForbiddenError();
  next();
};
