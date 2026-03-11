import prisma from '../config/db';
import { AppError } from '../middleware/error.middleware';
import { AuditService } from './audit.service';
import { AuditAction, AidStatus } from '@prisma/client';

export class AidService {
  async generateAidNumber() {
    const year = new Date().getFullYear();
    const count = await prisma.aidDistribution.count();
    return `AID-${year}-${String(count + 1).padStart(5, '0')}`;
  }

  async create(data: any, userId: string) {
    const distributionNumber = await this.generateAidNumber();

    const existing = await prisma.aidDistribution.findFirst({
      where: {
        beneficiaryId: data.beneficiaryId,
        aidType: data.aidType,
        cycle: data.cycle,
        distributionDate: data.distributionDate,
      },
    });

    if (existing) {
      throw new AppError('This beneficiary has already been scheduled for this aid type in this period.', 400);
    }

    const distribution = await prisma.aidDistribution.create({
      data: {
        ...data,
        distributionNumber,
        distributedById: userId,
      },
    });

    await AuditService.log(userId, AuditAction.CREATE, 'aid_distributions', distribution.id, null, distribution);
    return distribution;
  }

  async updateStatus(id: string, status: AidStatus, userId: string) {
    const existing = await prisma.aidDistribution.findUnique({ where: { id } });
    if (!existing) throw new AppError('Distribution not found', 404);

    const updated = await prisma.aidDistribution.update({
      where: { id },
      data: { status },
    });

    await AuditService.log(userId, AuditAction.UPDATE, 'aid_distributions', id, existing, updated);
    return updated;
  }

  async getById(id: string) {
    const distribution = await prisma.aidDistribution.findUnique({
      where: { id },
      include: {
        beneficiary: true,
        case: true,
        distributedBy: { select: { fullName: true } },
      },
    });

    if (!distribution) throw new AppError('Distribution not found', 404);
    return distribution;
  }

  async getByBeneficiary(beneficiaryId: string) {
    return prisma.aidDistribution.findMany({
      where: { beneficiaryId },
      orderBy: { distributionDate: 'desc' },
      include: { distributedBy: { select: { fullName: true } } },
    });
  }

  async findAll(query: any) {
    const { type, cycle, date_from, date_to } = query;
    const where: any = {};

    if (type) where.aidType = type;
    if (cycle) where.cycle = cycle;
    if (date_from || date_to) {
      where.distributionDate = {};
      if (date_from) where.distributionDate.gte = new Date(date_from);
      if (date_to) where.distributionDate.lte = new Date(date_to);
    }

    return prisma.aidDistribution.findMany({
      where,
      include: {
        beneficiary: { select: { fullName: true, caseNumber: true } },
        distributedBy: { select: { fullName: true } },
      },
      orderBy: { distributionDate: 'desc' },
    });
  }
}
