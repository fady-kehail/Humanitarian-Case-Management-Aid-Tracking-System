import prisma from '../config/db';
import { AuditAction } from '@prisma/client';

export class AuditService {
  static async log(
    userId: string,
    action: AuditAction,
    tableName: string,
    recordId: string,
    oldValues: any = null,
    newValues: any = null,
    ipAddress: string | null = null
  ) {
    try {
      await prisma.auditLog.create({
        data: {
          userId,
          action,
          tableName,
          recordId,
          oldValues: oldValues ? JSON.parse(JSON.stringify(oldValues)) : null,
          newValues: newValues ? JSON.parse(JSON.stringify(newValues)) : null,
          ipAddress,
        },
      });
    } catch (error) {
      console.error('Failed to create audit log:', error);
      // We don't throw here to avoid failing the main operation if logging fails
    }
  }
}
