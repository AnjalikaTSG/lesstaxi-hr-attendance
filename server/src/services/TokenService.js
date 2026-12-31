import jwt from 'jsonwebtoken';

export class TokenService {
  #secret;
  #expiresIn;

  constructor(secret, expiresIn) {
    this.#secret = secret;
    this.#expiresIn = expiresIn;
  }

  sign(user) {
    return jwt.sign({ sub: user.id, ver: user.tokenVersion }, this.#secret, {
      expiresIn: this.#expiresIn,
    });
  }

  verify(token) {
    return jwt.verify(token, this.#secret, { algorithms: ['HS256'] });
  }
}
