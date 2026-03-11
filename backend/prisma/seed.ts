import { PrismaClient, Role, DisabilityStatus, HousingStatus, Priority, CaseType, CaseStatus, CasePriority, AidType, AidCycle, AidStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seed...');

  // 1. Users
  const passwordHash = await bcrypt.hash('Admin@1234', 10);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@ngo.org' },
    update: {},
    create: {
      email: 'admin@ngo.org',
      fullName: 'Ahmed Mansour',
      passwordHash,
      role: Role.ADMIN,
      organization: 'International Relief Org',
    },
  });

  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@ngo.org' },
    update: {},
    create: {
      email: 'demo@ngo.org',
      fullName: 'Demo Administrator',
      passwordHash,
      role: Role.ADMIN,
      organization: 'International Relief Org',
      isDemo: true,
    } as any,
  });

  const caseWorkers = await Promise.all([
    prisma.user.upsert({
      where: { email: 'worker1@ngo.org' },
      update: {},
      create: { email: 'worker1@ngo.org', fullName: 'Fatima Zahra', passwordHash, role: Role.CASE_WORKER, organization: 'IRO' },
    }),
    prisma.user.upsert({
      where: { email: 'worker2@ngo.org' },
      update: {},
      create: { email: 'worker2@ngo.org', fullName: 'Omar Khalid', passwordHash, role: Role.CASE_WORKER, organization: 'IRO' },
    }),
  ]);

  const fieldOfficers = await Promise.all([
    prisma.user.upsert({
      where: { email: 'officer1@ngo.org' },
      update: {},
      create: { email: 'officer1@ngo.org', fullName: 'Zaid Hussein', passwordHash, role: Role.FIELD_OFFICER, organization: 'IRO' },
    }),
    prisma.user.upsert({
      where: { email: 'officer2@ngo.org' },
      update: {},
      create: { email: 'officer2@ngo.org', fullName: 'Layla Murad', passwordHash, role: Role.FIELD_OFFICER, organization: 'IRO' },
    }),
  ]);

  const analyst = await prisma.user.upsert({
    where: { email: 'analyst@ngo.org' },
    update: {},
    create: { email: 'analyst@ngo.org', fullName: 'Sami Yusuf', passwordHash, role: Role.DATA_ANALYST, organization: 'IRO' },
  });

  console.log('Users seeded.');

  // 2. Beneficiaries (60)
  const cities = ['Amman', 'Beirut', 'Aden', 'Gaza', 'Mosul', 'Idlib'];
  const nationalities = ['Syrian', 'Iraqi', 'Yemeni', 'Palestinian'];
  const firstNames = ['Mohammed', 'Sara', 'Ali', 'Noor', 'Hassan', 'Reem', 'Youssef', 'Mariam', 'Ibrahim', 'Aisha'];
  const lastNames = ['Al-Masri', 'Haddad', 'Tahan', 'Saleh', 'Bakir', 'Najjar', 'Hariri', 'Zaidan'];

  const beneficiaries = [];
  for (let i = 0; i < 60; i++) {
    const city = cities[i % cities.length];
    const nationality = nationalities[i % nationalities.length];
    const householdSize = Math.floor(Math.random() * 10) + 1;
    const monthlyIncome = Math.floor(Math.random() * 600);
    const score = Math.floor(Math.random() * 100);
    const priority = score >= 70 ? Priority.HIGH : score >= 40 ? Priority.MEDIUM : Priority.LOW;

    const ben = await prisma.beneficiary.create({
      data: {
        caseNumber: `BEN-2026-${String(i + 1).padStart(5, '0')}`,
        fullName: `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`,
        dateOfBirth: new Date(1970 + Math.floor(Math.random() * 40), Math.floor(Math.random() * 12), 1),
        gender: i % 2 === 0 ? 'Male' : 'Female',
        nationality,
        phone: `+96279${Math.floor(1000000 + Math.random() * 9000000)}`,
        email: `ben${i}@example.com`,
        householdSize,
        monthlyIncomeUsd: monthlyIncome,
        disabilityStatus: i % 5 === 0 ? DisabilityStatus.PHYSICAL : DisabilityStatus.NONE,
        housingStatus: i % 4 === 0 ? HousingStatus.DISPLACED : HousingStatus.RENTED,
        displacementStatus: i % 4 === 0,
        region: 'Middle East',
        city,
        address: `${city} Street ${i + 1}`,
        vulnerabilityScore: score,
        priority,
        registeredById: fieldOfficers[i % 2].id,
      },
    });
    beneficiaries.push(ben);
  }
  console.log('Beneficiaries seeded.');

  // 3. Cases (80)
  const caseTypes = [CaseType.FOOD, CaseType.MEDICAL, CaseType.SHELTER, CaseType.LEGAL, CaseType.PSYCHOSOCIAL];
  for (let i = 0; i < 80; i++) {
    const beneficiary = beneficiaries[i % beneficiaries.length];
    const type = caseTypes[i % caseTypes.length];
    const status = i % 4 === 0 ? CaseStatus.CLOSED : CaseStatus.OPEN;
    
    const c = await prisma.case.create({
      data: {
        caseNumber: `CASE-2026-${String(i + 1).padStart(5, '0')}`,
        beneficiaryId: beneficiary.id,
        assignedToId: caseWorkers[i % 2].id,
        type,
        status,
        priority: i % 3 === 0 ? CasePriority.HIGH : CasePriority.MEDIUM,
        description: `Case for ${type.toLowerCase()} assistance required in ${beneficiary.city}.`,
        notes: {
          create: [
            { content: 'Initial assessment completed.', writtenById: caseWorkers[i % 2].id },
            { content: 'Pending verification of documents.', writtenById: caseWorkers[i % 2].id },
            { content: 'Home visit conducted.', writtenById: fieldOfficers[i % 2].id, isPrivate: true }
          ]
        }
      },
    });
  }
  console.log('Cases seeded.');

  // 4. Aid Distributions (100)
  const aidTypes = [AidType.CASH, AidType.FOOD_BASKET, AidType.MEDICAL_KIT, AidType.HYGIENE_KIT];
  for (let i = 0; i < 100; i++) {
    const beneficiary = beneficiaries[i % beneficiaries.length];
    const aidType = aidTypes[i % aidTypes.length];
    
    await prisma.aidDistribution.create({
      data: {
        distributionNumber: `AID-2026-${String(i + 1).padStart(5, '0')}`,
        beneficiaryId: beneficiary.id,
        aidType,
        amountUsd: aidType === AidType.CASH ? 100 : null,
        quantity: 1,
        distributionDate: new Date(2025, 8 + (i % 6), Math.floor(Math.random() * 28) + 1),
        cycle: AidCycle.MONTHLY,
        distributedById: fieldOfficers[i % 2].id,
        status: AidStatus.DISTRIBUTED,
        notes: `Distributed at ${beneficiary.city} center.`
      },
    });
  }
  console.log('Aid Distributions seeded.');

  console.log('Seed completed successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
