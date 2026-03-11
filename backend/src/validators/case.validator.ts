import { z } from 'zod';
import { CaseType, CaseStatus, CasePriority } from '@prisma/client';

export const createCaseSchema = z.object({
  body: z.object({
    beneficiaryId: z.string().uuid(),
    assignedToId: z.string().uuid(),
    type: z.nativeEnum(CaseType),
    status: z.nativeEnum(CaseStatus).optional(),
    priority: z.nativeEnum(CasePriority),
    description: z.string().min(10),
  }),
});

export const updateCaseStatusSchema = z.object({
  body: z.object({
    status: z.nativeEnum(CaseStatus),
  }),
});

export const addCaseNoteSchema = z.object({
  body: z.object({
    content: z.string().min(1),
    isPrivate: z.boolean().optional(),
  }),
});
