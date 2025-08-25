import { exec } from 'child_process';

export const runMigrations = () => {
  exec('npx prisma migrate deploy', (error, stdout, stderr) => {
    if (error) {
      console.error('Migration error:', stderr);
      throw error;
    }
    console.log('Migrations applied:', stdout);
  });
};