export enum Role {
  ADMIN = 'ADMIN',
  CASE_WORKER = 'CASE_WORKER',
  FIELD_OFFICER = 'FIELD_OFFICER',
  DATA_ANALYST = 'DATA_ANALYST',
}

export enum CaseStatus {
  OPEN = 'OPEN',
  IN_PROGRESS = 'IN_PROGRESS',
  PENDING_AID = 'PENDING_AID',
  RESOLVED = 'RESOLVED',
  CLOSED = 'CLOSED',
}

export enum Priority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL',
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: Role;
  organization?: string;
}

export interface Beneficiary {
  id: string;
  fullName: string;
  caseNumber: string;
  dateOfBirth: string;
  gender: string;
  nationality: string;
  phone: string;
  email?: string;
  householdSize: number;
  monthlyIncomeUsd: number;
  vulnerabilityScore: number;
  priority: Priority;
  region: string;
  city: string;
  address: string;
  createdAt: string;
  updatedAt: string;
}

export interface Case {
  id: string;
  caseNumber: string;
  beneficiaryId: string;
  assignedToId: string;
  type: string;
  status: CaseStatus;
  priority: Priority;
  description: string;
  createdAt: string;
  updatedAt: string;
  closedAt?: string;
  beneficiary?: Beneficiary;
  assignedTo?: Partial<User>;
}

export interface AidDistribution {
  id: string;
  distributionNumber: string;
  beneficiaryId: string;
  caseId?: string;
  aidType: string;
  amountUsd?: number;
  quantity: number;
  status: string;
  distributionDate: string;
  cycle: string;
  notes?: string;
  beneficiary?: Beneficiary;
}
