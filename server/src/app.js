import { createDashboardRoutes } from './routes/dashboard.routes.js';
import cookieParser from 'cookie-parser';
import express from 'express';
import helmet from 'helmet';
import { NotFoundError } from './errors/AppError.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { createAttendanceRoutes } from './routes/attendance.routes.js';
import { createAuthRoutes } from './routes/auth.routes.js';
import { createReportRoutes } from './routes/report.routes.js';
import { createEmployeeRoutes } from './routes/employee.routes.js';

export const createApp = (container) => {
  const app = express();

  app.set('trust proxy', 1);
  app.use(helmet());
  app.use(express.json({ limit: '10kb' }));
  app.use(cookieParser());

  app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
  app.use('/api/auth', createAuthRoutes(container));
  app.use('/api/employees', createEmployeeRoutes(container));
  app.use('/api/attendance', createAttendanceRoutes(container));
  app.use('/api/dashboard', createDashboardRoutes(container));
  app.use('/api/reports', createReportRoutes(container));

  app.use(() => { throw new NotFoundError('Route not found'); });
  app.use(errorHandler);

  return app;
};
