import { Router } from 'express';
import { authorize, requirePasswordChanged } from '../middlewares/auth.js';
import { ROLES } from '../models/User.js';

export const createAttendanceRoutes = ({ attendanceController, authenticate }) => {
  const router = Router();
  router.use(authenticate, requirePasswordChanged, authorize(ROLES.EMPLOYEE));

  router.get('/me', attendanceController.overview);
  router.post('/check-in', attendanceController.checkIn);
  router.post('/check-out', attendanceController.checkOut);

  return router;
};
