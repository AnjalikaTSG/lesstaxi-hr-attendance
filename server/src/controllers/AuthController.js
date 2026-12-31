const COOKIE_NAME = 'token';

export class AuthController {
  constructor(authService, { isProduction }) {
    this.authService = authService;
    this.cookieOptions = { httpOnly: true, sameSite: 'lax', secure: isProduction, path: '/' };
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
      .cookie(COOKIE_NAME, token, { ...this.cookieOptions, maxAge: 8 * 60 * 60 * 1000 })
      .json({ user });
  }
}
