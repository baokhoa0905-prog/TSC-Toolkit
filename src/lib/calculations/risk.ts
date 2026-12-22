import type { RiskItem } from "@/types/proposal";

export type RiskLevel = "Low" | "Moderate" | "High";

export function calculateRiskScore(probability: number, impact: number): number {
  const p = Math.min(5, Math.max(1, Math.round(probability)));
  const i = Math.min(5, Math.max(1, Math.round(impact)));
  return p * i;
}

export function getRiskLevel(score: number): RiskLevel {
  if (score >= 15) return "High";
  if (score >= 8) return "Moderate";
  return "Low";
}

export function auditRisks(risks: RiskItem[]) {
  const scored = risks.map((r) => {
    const score = calculateRiskScore(r.probability, r.impact);
    const level = getRiskLevel(score);
    return { ...r, score, level };
  });

  const highRisks = scored.filter((r) => r.level === "High");
  const unmitigatedHighRisks = highRisks.filter(
    (r) => !r.contingencyPlan || r.contingencyPlan.trim().length < 5
  );

  return {
    scored,
    highRiskCount: highRisks.length,
    unmitigatedHighRisks,
    averageScore:
      scored.length > 0
        ? Number((scored.reduce((s, r) => s + r.score, 0) / scored.length).toFixed(1))
        : 0,
  };
}
