import { exec } from 'child_process';

class MigrationService {
  runMigrations() {
    exec('npx prisma migrate deploy', (error, stdout, stderr) => {
      if (error) {
        console.error('Migration error:', stderr);
        throw error;
      }
      console.log('Migration output:', stdout);
    });
  }
}

export default new MigrationService();