import { Router } from 'express';
import { authorize, requirePasswordChanged } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import { ROLES } from '../models/User.js';
import { employeeSchema } from '../validators/employee.validator.js';

export const createEmployeeRoutes = ({ employeeController, authenticate }) => {
  const router = Router();
  router.use(authenticate, requirePasswordChanged, authorize(ROLES.ADMIN));

  router.get('/', employeeController.list);
  router.post('/', validate(employeeSchema), employeeController.create);
  router.get('/options', employeeController.options);
  router.get('/:id', employeeController.get);
  router.put('/:id', validate(employeeSchema), employeeController.update);
  router.patch('/:id/deactivate', employeeController.deactivate);

  return router;
};
