import { exec } from 'child_process';
import { CronJob } from 'cron';

class BackupService {
  constructor() {
    this.scheduleBackup();
  }

  scheduleBackup() {
    const job = new CronJob('0 0 * * *', () => {
      this.performBackup();
    });
    job.start();
  }

  performBackup() {
    exec('pg_dumpall -U postgres | gzip > /backups/db-backup.gz', (error, stdout, stderr) => {
      if (error) {
        console.error(`Backup error: ${stderr}`);
      } else {
        console.log('Backup successful:', stdout);
      }
    });
  }
}

export default new BackupService();