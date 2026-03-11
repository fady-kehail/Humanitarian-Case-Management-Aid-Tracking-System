import prisma from '../config/db';
import { AppError } from '../middleware/error.middleware';
import { AuditService } from './audit.service';
import { AuditAction, CaseStatus } from '@prisma/client';

export class CaseService {
  async generateCaseNumber() {
    const year = new Date().getFullYear();
    const count = await prisma.case.count();
    return `CASE-${year}-${String(count + 1).padStart(5, '0')}`;
  }

  async create(data: any, userId: string) {
    const caseNumber = await this.generateCaseNumber();
    const caseRecord = await prisma.case.create({
      data: {
        ...data,
        caseNumber,
      },
    });

    await AuditService.log(userId, AuditAction.CREATE, 'cases', caseRecord.id, null, caseRecord);
    return caseRecord;
  }

  async update(id: string, data: any, userId: string) {
    const existing = await prisma.case.findUnique({ where: { id } });
    if (!existing) throw new AppError('Case not found', 404);

    const updated = await prisma.case.update({
      where: { id },
      data: {
        ...data,
        closedAt: data.status === CaseStatus.CLOSED ? new Date() : existing.closedAt,
      },
    });

    await AuditService.log(userId, AuditAction.UPDATE, 'cases', id, existing, updated);
    return updated;
  }

  async addNote(caseId: string, content: string, isPrivate: boolean, userId: string) {
    const note = await prisma.caseNote.create({
      data: {
        caseId,
        content,
        isPrivate,
        writtenById: userId,
      },
    });
    return note;
  }

  async getById(id: string) {
    const caseRecord = await prisma.case.findUnique({
      where: { id },
      include: {
        beneficiary: true,
        assignedTo: { select: { fullName: true, email: true } },
        notes: {
          include: { writtenBy: { select: { fullName: true } } },
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!caseRecord) throw new AppError('Case not found', 404);
    return caseRecord;
  }

  async findAll(query: any) {
    const { status, type, assignedTo, beneficiaryId } = query;
    const where: any = {};

    if (status) where.status = status;
    if (type) where.type = type;
    if (assignedTo) where.assignedToId = assignedTo;
    if (beneficiaryId) where.beneficiaryId = beneficiaryId;

    return prisma.case.findMany({
      where,
      include: {
        beneficiary: { select: { fullName: true, caseNumber: true } },
        assignedTo: { select: { fullName: true } },
      },
      orderBy: { updatedAt: 'desc' },
    });
  }
}
