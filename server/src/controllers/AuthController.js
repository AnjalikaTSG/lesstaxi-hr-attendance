import { COOKIE_NAME, cookieOptions } from '../utils/cookie.js';

export class AuthController {
  constructor(authService, config) {
    this.authService = authService;
    this.cookieOptions = cookieOptions(config);
  }

  // Arrow functions keep "this" when Express calls these methods
  login = async (req, res) => {
    const { email, password } = req.body;
    const { user, token } = await this.authService.login(email, password);
    this.#sendSession(res, user, token);
  };

  changePassword = async (req, res) => {
    const { currentPassword, newPassword } = req.body;
    const { user, token } = await this.authService.changePassword(req.user.id, currentPassword, newPassword);
    this.#sendSession(res, user, token);
  };

  me = (req, res) => res.json({ user: req.user });

  logout = (_req, res) => res.clearCookie(COOKIE_NAME, this.cookieOptions).status(204).end();

  #sendSession(res, user, token) {
    res
      .cookie(COOKIE_NAME, token, this.cookieOptions)
      .json({ user });
  }
}
