import { exec } from 'child_process';

class BackupService {
  backupDatabase() {
    const backupCommand = 'pg_dump mydatabase > backup.sql'; // Replace with actual command
    exec(backupCommand, (error, stdout, stderr) => {
      if (error) {
        console.error('Backup error:', stderr);
        throw error;
      }
      console.log('Backup completed successfully:', stdout);
    });
  }
}

export default new BackupService();