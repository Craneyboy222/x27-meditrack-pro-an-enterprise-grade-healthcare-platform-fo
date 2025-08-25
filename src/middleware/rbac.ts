import { Request, Response, NextFunction } from 'express';
import { Role } from '../types/auth';

export const authorizeRole = (roles: Role[]) => (req: Request, res: Response, next: NextFunction) => {
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ message: 'Forbidden' });
  }
  next();
};