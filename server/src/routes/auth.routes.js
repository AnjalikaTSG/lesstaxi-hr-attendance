import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { validate } from '../middlewares/validate.js';
import { changePasswordSchema, loginSchema } from '../validators/auth.validator.js';

export const createAuthRoutes = ({ authController, authenticate }) => {
  const router = Router();
  const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    skipSuccessfulRequests: true,
    message: { message: 'Too many attempts, try again later' },
  });

  router.post('/login', loginLimiter, validate(loginSchema), authController.login);
  router.post('/logout', authController.logout);
  router.get('/me', authenticate, authController.me);
  router.post('/change-password', authenticate, validate(changePasswordSchema), authController.changePassword);

  return router;
};
