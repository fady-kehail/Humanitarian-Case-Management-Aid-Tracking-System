import { z } from 'zod';
import { AidType, AidCycle, AidStatus } from '@prisma/client';

export const createAidDistributionSchema = z.object({
  body: z.object({
    beneficiaryId: z.string().uuid(),
    caseId: z.string().uuid().optional().nullable(),
    aidType: z.nativeEnum(AidType),
    amountUsd: z.number().min(0).optional().nullable(),
    quantity: z.number().int().min(1),
    distributionDate: z.string().transform((str) => new Date(str)),
    cycle: z.nativeEnum(AidCycle),
    notes: z.string().optional().nullable(),
  }),
});

export const updateAidStatusSchema = z.object({
  body: z.object({
    status: z.nativeEnum(AidStatus),
  }),
});
