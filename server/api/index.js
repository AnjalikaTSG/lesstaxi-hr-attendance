// Entry point for Vercel. Local development still uses src/server.js
import { createApp } from '../src/app.js';
import { connectDatabase } from '../src/config/db.js';
import { env } from '../src/config/env.js';
import { createContainer } from '../src/container.js';
import { UserRepository } from '../src/repositories/UserRepository.js';

await connectDatabase(env.mongoUri);

export default createApp(createContainer({ config: env, userRepository: new UserRepository() }));
