import { Router } from 'express';
import { authorize, requirePasswordChanged } from '../middlewares/auth.js';
import { validateQuery } from '../middlewares/validate.js';
import { ROLES } from '../models/User.js';
import { monthlyReportSchema } from '../validators/report.validator.js';

export const createReportRoutes = ({ reportController, authenticate }) => {
  const router = Router();
  router.use(authenticate, requirePasswordChanged, authorize(ROLES.ADMIN));
  router.get('/monthly', validateQuery(monthlyReportSchema), reportController.monthly);
  return router;
};
