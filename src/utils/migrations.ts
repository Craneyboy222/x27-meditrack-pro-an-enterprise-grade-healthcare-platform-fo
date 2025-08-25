import { exec } from 'child_process';
import { Logger } from './logger';

const logger = new Logger();

export function runMigrations() {
  exec('prisma migrate deploy', (error, stdout, stderr) => {
    if (error) {
      logger.error('Migration error', error);
      return;
    }
    if (stderr) {
      logger.error('Migration stderr', stderr);
      return;
    }
    logger.info('Migration stdout', stdout);
  });
}