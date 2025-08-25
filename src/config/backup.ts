/* Backup configuration */
export const BACKUP_CONFIG = {
  frequency: 'daily', // Options: 'hourly', 'daily', 'weekly'
  retentionPeriod: 30, // days
  encryption: true,
  storageLocation: 's3://meditrack-backups/',
  notificationEmail: 'admin@meditrackpro.com'
};