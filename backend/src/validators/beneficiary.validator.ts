import { z } from 'zod';
import { DisabilityStatus, HousingStatus } from '@prisma/client';

export const beneficiarySchema = z.object({
  body: z.object({
    fullName: z.string().min(3),
    dateOfBirth: z.string().transform((str) => new Date(str)),
    gender: z.string(),
    nationality: z.string(),
    phone: z.string(),
    email: z.string().email().optional().nullable(),
    householdSize: z.number().int().min(1),
    monthlyIncomeUsd: z.number().min(0),
    disabilityStatus: z.nativeEnum(DisabilityStatus),
    housingStatus: z.nativeEnum(HousingStatus),
    displacementStatus: z.boolean(),
    displacementDate: z.string().optional().transform((str) => (str ? new Date(str) : null)).nullable(),
    region: z.string(),
    city: z.string(),
    address: z.string(),
  }),
});

export const updateBeneficiarySchema = beneficiarySchema.deepPartial();
