export interface AuditLog {
  userId: string;
  role: string;
  method: string;
  path: string;
  timestamp: Date;
}