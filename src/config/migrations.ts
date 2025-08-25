import { execSync } from 'child_process';

export function runMigrations() {
  try {
    execSync('prisma migrate deploy', { stdio: 'inherit' });
  } catch (error) {
    console.error('Migration failed:', error);
  }
}