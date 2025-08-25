import { Request } from 'express';
import { logEvent } from '../database/audit';

export const auditLog = (req: Request) => {
  const { method, path, user } = req;
  logEvent({
    userId: user?.id,
    role: user?.role,
    method,
    path,
    timestamp: new Date()
  });
};