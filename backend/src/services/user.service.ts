import prisma from '../config/db';
import bcrypt from 'bcryptjs';
import { AppError } from '../middleware/error.middleware';
import { AuditService } from './audit.service';
import { AuditAction } from '@prisma/client';

export class UserService {
  async findAll() {
    return prisma.user.findMany({
      select: {
        id: true,
        fullName: true,
        email: true,
        role: true,
        organization: true,
        isActive: true,
        createdAt: true,
      },
    });
  }

  async create(data: any, adminId: string) {
    const passwordHash = await bcrypt.hash(data.password, 10);
    const user = await prisma.user.create({
      data: {
        fullName: data.fullName,
        email: data.email,
        passwordHash,
        role: data.role,
        organization: data.organization,
      },
    });

    await AuditService.log(adminId, AuditAction.CREATE, 'users', user.id, null, { email: user.email, role: user.role });
    return user;
  }

  async update(id: string, data: any, adminId: string) {
    const existing = await prisma.user.findUnique({ where: { id } });
    if (!existing) throw new AppError('User not found', 404);

    if (data.password) {
      data.passwordHash = await bcrypt.hash(data.password, 10);
      delete data.password;
    }

    const updated = await prisma.user.update({
      where: { id },
      data,
    });

    await AuditService.log(adminId, AuditAction.UPDATE, 'users', id, { email: existing.email }, { email: updated.email });
    return updated;
  }
}
