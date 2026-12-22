import type { UnitEconomicsInput } from "@/types/proposal";

export interface UnitEconomicsResult {
  cac: number | null;
  ltv: number | null;
  ltvCacRatio: number | null;
  paybackMonths: number | null;
  churnRatePercent: number | null;
  retentionRatePercent: number | null;
  healthStatus: "Healthy (>=3:1)" | "Borderline (1:1-3:1)" | "Losing Money (<1:1)" | "N/A";
}

export function calculateUnitEconomics(
  input: UnitEconomicsInput,
  marketingSpendVnd: number,
  newCustomersAcquired: number,
  grossMarginPercent: number | null
): UnitEconomicsResult {
  const cac = newCustomersAcquired > 0 ? marketingSpendVnd / newCustomersAcquired : null;
  const gm = grossMarginPercent !== null ? grossMarginPercent / 100 : 0;

  const ltv =
    input.aovVnd > 0 && input.purchasesPerYear > 0 && input.retentionYears > 0 && gm > 0
      ? input.aovVnd * input.purchasesPerYear * input.retentionYears * gm
      : null;

  const ltvCacRatio = ltv !== null && cac !== null && cac > 0 ? ltv / cac : null;

  const monthlyGrossProfit = input.monthlyRevenuePerCustomer * gm;
  const paybackMonths =
    cac !== null && monthlyGrossProfit > 0 ? cac / monthlyGrossProfit : null;

  const churnRatePercent =
    input.startingCustomers > 0
      ? (Math.min(input.lostCustomers, input.startingCustomers) / input.startingCustomers) *
        100
      : null;

  const retentionRatePercent =
    churnRatePercent !== null ? 100 - churnRatePercent : null;

  let healthStatus: UnitEconomicsResult["healthStatus"] = "N/A";
  if (ltvCacRatio !== null) {
    if (ltvCacRatio >= 3) healthStatus = "Healthy (>=3:1)";
    else if (ltvCacRatio >= 1) healthStatus = "Borderline (1:1-3:1)";
    else healthStatus = "Losing Money (<1:1)";
  }

  return {
    cac,
    ltv,
    ltvCacRatio,
    paybackMonths,
    churnRatePercent,
    retentionRatePercent,
    healthStatus,
  };
}
