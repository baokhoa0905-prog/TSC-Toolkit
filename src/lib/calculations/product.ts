import type { BomComponent, OpportunityScoreInput, RiceFeature } from "@/types/proposal";

export const OPPORTUNITY_WEIGHTS: Record<keyof OpportunityScoreInput, number> = {
  problemSeverity: 0.2,
  frequency: 0.15,
  marketReach: 0.2,
  solutionFeasibility: 0.15,
  teamAdvantage: 0.1,
  commercialPotential: 0.2,
};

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

export function calculateRiceScore(feature: RiceFeature): number {
  if (feature.effort <= 0 || feature.reach < 0) return 0;
  const conf = Math.min(100, Math.max(0, feature.confidence)) / 100;
  return Number(((feature.reach * feature.impact * conf) / feature.effort).toFixed(1));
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
