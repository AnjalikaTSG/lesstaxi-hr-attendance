import { BaseRepository } from './BaseRepository.js';
import { User } from '../models/User.js';

export class UserRepository extends BaseRepository {
  constructor() {
    super(User);
  }

  findByEmailWithPassword(email) {
    return this.findOne({ email }).select('+passwordHash');
  }

  findByIdWithPassword(id) {
    return this.findById(id).select('+passwordHash');
  }
}
