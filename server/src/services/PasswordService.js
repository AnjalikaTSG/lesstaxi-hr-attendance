import bcrypt from 'bcryptjs';
import { randomBytes } from 'node:crypto';

export class PasswordService {
  #rounds = 12;

  hash(password) { return bcrypt.hash(password, this.#rounds); }
  compare(password, hash) { return bcrypt.compare(password, hash); }
  generateTemporary() { return `Tmp1-${randomBytes(6).toString('base64url')}`; }
}
