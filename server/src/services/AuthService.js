import { UnauthorizedError, ValidationError } from '../errors/AppError.js';

export class AuthService {
  constructor({ userRepository, passwordService, tokenService }) {
    this.users = userRepository;
    this.passwords = passwordService;
    this.tokens = tokenService;
  }

  async login(email, password) {
    const user = await this.users.findByEmailWithPassword(email);
    const valid = user && (await this.passwords.compare(password, user.passwordHash));
    // Same message for every failure, so nobody can discover which emails exist
    if (!valid || !user.isActive) throw new UnauthorizedError('Invalid email or password');

    return { user, token: this.tokens.sign(user) };
  }

  async changePassword(userId, currentPassword, newPassword) {
    const user = await this.users.findByIdWithPassword(userId);
    if (!(await this.passwords.compare(currentPassword, user.passwordHash))) {
      throw new ValidationError([{ field: 'currentPassword', message: 'Current password is incorrect' }]);
    }

    user.passwordHash = await this.passwords.hash(newPassword);
    user.mustChangePassword = false;
    user.tokenVersion += 1;
    await user.save();

    return { user, token: this.tokens.sign(user) };
  }
}
