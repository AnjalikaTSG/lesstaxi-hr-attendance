import mongoose from 'mongoose';
import { connectDatabase } from '../config/db.js';
import { env } from '../config/env.js';
import { ROLES } from '../models/User.js';
import { UserRepository } from '../repositories/UserRepository.js';
import { PasswordService } from '../services/PasswordService.js';

const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

try {
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD || ADMIN_PASSWORD.length < 8) {
    throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD (8+ characters) in .env');
  }
  await connectDatabase(env.mongoUri);
  const users = new UserRepository();

  if (await users.findOne({ email: ADMIN_EMAIL.toLowerCase() })) {
    console.log('Admin already exists');
  } else {
    await users.create({
      employeeId: 'ADM001',
      fullName: 'System Admin',
      email: ADMIN_EMAIL,
      passwordHash: await new PasswordService().hash(ADMIN_PASSWORD),
      role: ROLES.ADMIN,
      mustChangePassword: false,
    });
    console.log('Admin created');
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
