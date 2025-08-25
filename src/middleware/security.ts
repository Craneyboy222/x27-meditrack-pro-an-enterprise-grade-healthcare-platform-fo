import helmet from 'helmet';
import { Request, Response, NextFunction } from 'express';
import { auditLog } from '../services/audit';

export const securityMiddleware = (req: Request, res: Response, next: NextFunction) => {
  helmet()(req, res, () => {
    auditLog(req);
    next();
  });
};