import prisma from '../config/db';

export class AuditLogService {
  async findAll(query: any) {
    const { user_id, action, table_name, date_from } = query;
    const where: any = {};

    if (user_id) where.userId = user_id;
    if (action) where.action = action;
    if (table_name) where.tableName = table_name;
    if (date_from) where.timestamp = { gte: new Date(date_from) };

    return prisma.auditLog.findMany({
      where,
      include: { user: { select: { fullName: true, email: true } } },
      orderBy: { timestamp: 'desc' },
      take: 50, // Limit for performance
    });
  }
}
