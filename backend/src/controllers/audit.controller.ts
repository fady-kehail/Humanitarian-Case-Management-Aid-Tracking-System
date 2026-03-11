import { Request, Response, NextFunction } from 'express';
import { AuditLogService } from '../services/audit-log.service';

const auditLogService = new AuditLogService();

export class AuditController {
  async getLogs(req: Request, res: Response, next: NextFunction) {
    try {
      const logs = await auditLogService.findAll(req.query);
      res.json({ status: 'success', data: logs });
    } catch (error) {
      next(error);
    }
  }
}
