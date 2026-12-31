import { createApp } from './app.js';
import { connectDatabase } from './config/db.js';
import { env } from './config/env.js';
import { createContainer } from './container.js';
import { UserRepository } from './repositories/UserRepository.js';

try {
  await connectDatabase(env.mongoUri);
  const container = createContainer({ config: env, userRepository: new UserRepository() });
  createApp(container).listen(env.port, () => console.log(`API running on port ${env.port}`));
} catch (error) {
  console.error('Startup failed:', error.message);
  process.exit(1);
}
