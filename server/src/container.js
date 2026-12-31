// All objects are created and connected here (dependency injection)
import { AuthController } from './controllers/AuthController.js';
import { createAuthenticate } from './middlewares/auth.js';
import { EmployeeController } from './controllers/EmployeeController.js';
import { EmployeeService } from './services/EmployeeService.js';
import { AuthService } from './services/AuthService.js';
import { PasswordService } from './services/PasswordService.js';
import { TokenService } from './services/TokenService.js';

export const createContainer = ({ config, userRepository }) => {
  const passwordService = new PasswordService();
  const tokenService = new TokenService(config.jwtSecret, config.jwtExpiresIn);
  const authService = new AuthService({ userRepository, passwordService, tokenService });

  return {
    passwordService,
    authController: new AuthController(authService, config),
    employeeController: new EmployeeController(new EmployeeService({ userRepository, passwordService })),
    authenticate: createAuthenticate({ tokenService, userRepository }),
  };
};
