export const COOKIE_NAME = 'token';

// No maxAge: this is a session cookie, which the browser drops when it closes
export const cookieOptions = ({ isProduction }) => ({
  httpOnly: true,
  sameSite: 'lax',
  secure: Boolean(isProduction),
  path: '/',
});
