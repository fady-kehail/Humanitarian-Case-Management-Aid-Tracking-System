import { DisabilityStatus, HousingStatus, Priority } from '@prisma/client';
import { SCORING_WEIGHTS, PRIORITY_THRESHOLDS } from '../utils/constants';

export interface ScoringResult {
  score: number;
  priority: Priority;
  breakdown: {
    income: number;
    householdSize: number;
    disability: number;
    displacement: number;
    housing: number;
  };
}

export class ScoringService {
  static calculateScore(data: {
    monthlyIncomeUsd: number;
    householdSize: number;
    disabilityStatus: DisabilityStatus;
    displacementStatus: boolean;
    housingStatus: HousingStatus;
  }): ScoringResult {
    const breakdown = {
      income: this.calculateIncomeScore(data.monthlyIncomeUsd),
      householdSize: this.calculateHouseholdSizeScore(data.householdSize),
      disability: this.calculateDisabilityScore(data.disabilityStatus),
      displacement: data.displacementStatus ? SCORING_WEIGHTS.DISPLACEMENT.DISPLACED : SCORING_WEIGHTS.DISPLACEMENT.NOT_DISPLACED,
      housing: this.calculateHousingScore(data.housingStatus),
    };

    const score = Object.values(breakdown).reduce((acc, val) => acc + val, 0);
    const priority = this.getPriority(score);

    return { score, priority, breakdown };
  }

  private static calculateIncomeScore(income: number): number {
    const w = SCORING_WEIGHTS.INCOME;
    if (income === 0) return w.ZERO;
    if (income <= 100) return w.LOW;
    if (income <= 300) return w.MEDIUM;
    if (income <= 500) return w.HIGH;
    return w.MAX;
  }

  private static calculateHouseholdSizeScore(size: number): number {
    const w = SCORING_WEIGHTS.HOUSEHOLD_SIZE;
    if (size >= 8) return w.EXTREME;
    if (size >= 5) return w.LARGE;
    if (size >= 3) return w.MEDIUM;
    return w.SMALL;
  }

  private static calculateDisabilityScore(status: DisabilityStatus): number {
    const w = SCORING_WEIGHTS.DISABILITY;
    switch (status) {
      case DisabilityStatus.PHYSICAL:
      case DisabilityStatus.MENTAL:
        return w.SEVERE;
      case DisabilityStatus.HEARING:
      case DisabilityStatus.VISUAL:
        return w.SENSORY;
      default:
        return w.NONE;
    }
  }

  private static calculateHousingScore(status: HousingStatus): number {
    const w = SCORING_WEIGHTS.HOUSING;
    switch (status) {
      case HousingStatus.STREET:
      case HousingStatus.DISPLACED:
        return w.STREET;
      case HousingStatus.SHELTER:
        return w.SHELTER;
      case HousingStatus.RENTED:
        return w.RENTED;
      default:
        return w.OWNED;
    }
  }

  private static getPriority(score: number): Priority {
    if (score >= PRIORITY_THRESHOLDS.HIGH) return Priority.HIGH;
    if (score >= PRIORITY_THRESHOLDS.MEDIUM) return Priority.MEDIUM;
    return Priority.LOW;
  }
}
