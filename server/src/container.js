import { DashboardService } from './services/DashboardService.js';
import { EmailService } from './services/EmailService.js';
// All objects are created and connected here (dependency injection)
import { AttendanceController } from './controllers/AttendanceController.js';
import { AttendanceRepository } from './repositories/AttendanceRepository.js';
import { AttendanceService } from './services/AttendanceService.js';
import { ReportController } from './controllers/ReportController.js';
import { ReportService } from './services/ReportService.js';
import { AuthController } from './controllers/AuthController.js';
import { createAuthenticate } from './middlewares/auth.js';
import { EmployeeController } from './controllers/EmployeeController.js';
import { EmployeeService } from './services/EmployeeService.js';
import { AuthService } from './services/AuthService.js';
import { PasswordService } from './services/PasswordService.js';
import { TokenService } from './services/TokenService.js';

export const createContainer = ({ config, userRepository, attendanceRepository = new AttendanceRepository() }) => {
  const passwordService = new PasswordService();
  const tokenService = new TokenService(config.jwtSecret, config.jwtExpiresIn);
  const authService = new AuthService({ userRepository, passwordService, tokenService });
  const employeeService = new EmployeeService({ userRepository, passwordService, emailService: new EmailService(config) });

  return {
    passwordService,
    dashboardService: new DashboardService({ userRepository, attendanceRepository }),
    authController: new AuthController(authService, config),
    employeeController: new EmployeeController(employeeService),
    attendanceController: new AttendanceController(new AttendanceService({ attendanceRepository })),
    reportController: new ReportController(new ReportService({ employeeService, attendanceRepository })),
    authenticate: createAuthenticate({ tokenService, userRepository, config }),
  };
};
