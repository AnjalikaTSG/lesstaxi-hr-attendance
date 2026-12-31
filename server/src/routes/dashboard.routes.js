import { Router } from 'express';
import { authorize, requirePasswordChanged } from '../middlewares/auth.js';
import { ROLES } from '../models/User.js';

export const createDashboardRoutes = ({ dashboardService, authenticate }) => {
  const router = Router();
  router.use(authenticate, requirePasswordChanged, authorize(ROLES.ADMIN));
  router.get('/', async (_req, res) => res.json(await dashboardService.summary()));
  return router;
};
