import { exec } from 'child_process';
import { Logger } from './logger';

const logger = new Logger();

export function backupDatabase() {
  exec('pg_dump mydatabase > backup.sql', (error, stdout, stderr) => {
    if (error) {
      logger.error('Backup error', error);
      return;
    }
    if (stderr) {
      logger.error('Backup stderr', stderr);
      return;
    }
    logger.info('Backup stdout', stdout);
  });
}