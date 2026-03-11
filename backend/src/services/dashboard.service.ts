import prisma from '../config/db';
import { CaseStatus, Priority } from '@prisma/client';

export class DashboardService {
  async getSummary() {
    const [totalBeneficiaries, activeCases, highPriorityCount, aidThisMonth] = await Promise.all([
      prisma.beneficiary.count({ where: { deletedAt: null } }),
      prisma.case.count({ where: { status: { not: CaseStatus.CLOSED } } }),
      prisma.beneficiary.count({ where: { priority: Priority.HIGH, deletedAt: null } }),
      prisma.aidDistribution.aggregate({
        _sum: { amountUsd: true },
        where: {
          distributionDate: {
            gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
          },
        },
      }),
    ]);

    return {
      totalBeneficiaries,
      activeCases,
      highPriorityCount,
      aidDistributedThisMonth: Number(aidThisMonth._sum.amountUsd) || 0,
    };
  }

  async getTrends() {
    const now = new Date();
    const months = Array.from({ length: 6 }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      return { start: d, label: d.toLocaleString('default', { month: 'short' }) };
    }).reverse();

    const trends = await Promise.all(
      months.map(async (m) => {
        const count = await prisma.beneficiary.count({
          where: {
            createdAt: {
              gte: m.start,
              lt: new Date(m.start.getFullYear(), m.start.getMonth() + 1, 1),
            },
            deletedAt: null,
          },
        });
        return { month: m.label, registrations: count };
      })
    );

    return trends;
  }

  async getPriorityDistribution() {
    const distribution = await prisma.beneficiary.groupBy({
      by: ['priority'],
      _count: { _all: true },
      where: { deletedAt: null },
    });
    return distribution;
  }

  async getAidByType() {
    const aid = await prisma.aidDistribution.groupBy({
      by: ['aidType'],
      _count: { _all: true },
    });
    return aid;
  }
}
