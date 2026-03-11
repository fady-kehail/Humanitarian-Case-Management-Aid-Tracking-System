import { Request, Response, NextFunction } from 'express';
import { AppError } from './error.middleware';

export const demoRestrict = (req: any, res: Response, next: NextFunction) => {
  if (req.user && req.user.isDemo) {
    const isMutation = ['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method);
    
    // Allow login/logout/refresh even if it's a POST
    const isAuthRoute = req.path.includes('/auth');

    if (isMutation && !isAuthRoute) {
      return next(new AppError('Unauthorized: Actions are restricted in demo mode', 403));
    }
  }
  next();
};
