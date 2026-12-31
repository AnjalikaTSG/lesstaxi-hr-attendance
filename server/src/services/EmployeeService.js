import { NotFoundError } from '../errors/AppError.js';
import { ROLES } from '../models/User.js';

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export class EmployeeService {
  constructor({ userRepository, passwordService }) {
    this.users = userRepository;
    this.passwords = passwordService;
  }

  list(search = '') {
    const filter = { role: ROLES.EMPLOYEE };
    if (search) filter.fullName = { $regex: escapeRegex(search), $options: 'i' };
    return this.users.find(filter, { fullName: 1 });
  }

  async get(id) {
    const employee = await this.users.findOne({ _id: id, role: ROLES.EMPLOYEE });
    if (!employee) throw new NotFoundError('Employee not found');
    return employee;
  }

  async create(data) {
    const temporaryPassword = this.passwords.generateTemporary();
    const passwordHash = await this.passwords.hash(temporaryPassword);
    const employee = await this.users.create({ ...data, passwordHash, role: ROLES.EMPLOYEE });
    return { employee, temporaryPassword };
  }

  async update(id, data) {
    const employee = await this.get(id);
    employee.set(data);
    return employee.save();
  }

  deactivate(id) {
    return this.update(id, { isActive: false });
  }
}
