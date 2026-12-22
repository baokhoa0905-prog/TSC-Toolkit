import type { BomComponent, OpportunityScoreInput, RiceFeature } from "@/types/proposal";

export const OPPORTUNITY_WEIGHTS: Record<keyof OpportunityScoreInput, number> = {
  problemSeverity: 0.2,
  frequency: 0.15,
  marketReach: 0.2,
  solutionFeasibility: 0.15,
  teamAdvantage: 0.1,
  commercialPotential: 0.2,
};

/**
 * Weighted Opportunity Score on a 0-100 scale
 */
export function calculateOpportunityScore(input: OpportunityScoreInput): number {
  const weightedSum =
    input.problemSeverity * OPPORTUNITY_WEIGHTS.problemSeverity +
    input.frequency * OPPORTUNITY_WEIGHTS.frequency +
    input.marketReach * OPPORTUNITY_WEIGHTS.marketReach +
    input.solutionFeasibility * OPPORTUNITY_WEIGHTS.solutionFeasibility +
    input.teamAdvantage * OPPORTUNITY_WEIGHTS.teamAdvantage +
    input.commercialPotential * OPPORTUNITY_WEIGHTS.commercialPotential;

  return Math.round((weightedSum / 5) * 100);
}

/**
 * RICE = (Reach * Impact * (Confidence / 100)) / Effort
 */
export function calculateRiceScore(feature: RiceFeature): number | null {
  if (feature.effort <= 0 || feature.reach < 0) return null;
  const conf = Math.min(100, Math.max(0, feature.confidence)) / 100;
  return Number(((feature.reach * feature.impact * conf) / feature.effort).toFixed(2));
}

export function calculateBomUnitCost(bom: BomComponent[]): {
  totalUnitCost: number;
  tbdCount: number;
} {
  let totalUnitCost = 0;
  let tbdCount = 0;
  for (const item of bom) {
    if (item.isTbd) {
      tbdCount += 1;
      continue;
    }
    totalUnitCost += Math.max(0, item.qtyPerUnit) * Math.max(0, item.unitCostVnd);
  }
  return { totalUnitCost, tbdCount };
}
