import prisma from '../config/db';
import { ScoringService } from './scoring.service';
import { AuditService } from './audit.service';
import { AppError } from '../middleware/error.middleware';
import { AuditAction } from '@prisma/client';

export class BeneficiaryService {
  async generateCaseNumber() {
    const year = new Date().getFullYear();
    const count = await prisma.beneficiary.count();
    return `BEN-${year}-${String(count + 1).padStart(5, '0')}`;
  }

  async create(data: any, userId: string) {
    const scoring = ScoringService.calculateScore(data);
    const caseNumber = await this.generateCaseNumber();

    const beneficiary = await prisma.beneficiary.create({
      data: {
        ...data,
        caseNumber,
        vulnerabilityScore: scoring.score,
        priority: scoring.priority,
        registeredById: userId,
      },
    });

    await AuditService.log(userId, AuditAction.CREATE, 'beneficiaries', beneficiary.id, null, beneficiary);
    return beneficiary;
  }

  async update(id: string, data: any, userId: string) {
    const existing = await prisma.beneficiary.findUnique({ where: { id } });
    if (!existing || existing.deletedAt) throw new AppError('Beneficiary not found', 404);

    const mergedData = { ...existing, ...data };
    const scoring = ScoringService.calculateScore(mergedData);

    const updated = await prisma.beneficiary.update({
      where: { id },
      data: {
        ...data,
        vulnerabilityScore: scoring.score,
        priority: scoring.priority,
      },
    });

    await AuditService.log(userId, AuditAction.UPDATE, 'beneficiaries', id, existing, updated);
    return updated;
  }

  async delete(id: string, userId: string) {
    const existing = await prisma.beneficiary.findUnique({ where: { id } });
    if (!existing) throw new AppError('Beneficiary not found', 404);

    const deleted = await prisma.beneficiary.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    await AuditService.log(userId, AuditAction.DELETE, 'beneficiaries', id, existing, null);
    return deleted;
  }

  async findById(id: string) {
    const beneficiary = await prisma.beneficiary.findUnique({
      where: { id },
      include: {
        registeredBy: { select: { fullName: true, email: true } },
        documents: true,
        cases: true,
        aidDistributions: true,
      },
    });

    if (!beneficiary || beneficiary.deletedAt) throw new AppError('Beneficiary not found', 404);
    return beneficiary;
  }

  async findAll(query: any) {
    const { page = 1, limit = 10, search, priority, region, disability } = query;
    const skip = (Number(page) - 1) * Number(limit);

    const where: any = {
      deletedAt: null,
      AND: [],
    };

    if (search) {
      where.AND.push({
        OR: [
          { fullName: { contains: search, mode: 'insensitive' } },
          { caseNumber: { contains: search, mode: 'insensitive' } },
          { phone: { contains: search, mode: 'insensitive' } },
        ],
      });
    }

    if (priority) where.priority = priority;
    if (region) where.region = region;
    if (disability) where.disabilityStatus = disability;

    const [total, beneficiaries] = await Promise.all([
      prisma.beneficiary.count({ where }),
      prisma.beneficiary.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { createdAt: 'desc' },
        include: { registeredBy: { select: { fullName: true } } },
      }),
    ]);

    return {
      beneficiaries,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        pages: Math.ceil(total / Number(limit)),
      },
    };
  }
}
