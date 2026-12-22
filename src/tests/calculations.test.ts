import { describe, expect, it } from "vitest";
import {
  calculateCashBreakEven,
  calculateFinancialMetrics,
  calculateMarketSizing,
  calculateMarketingFunnel,
  calculateOperatingBreakEven,
  calculateTargetPrice,
  calculateThreeScenarios,
  evaluateProposalHealth,
} from "@/lib/calculations";
import { SAMPLE_PROPOSAL_1 } from "@/store/useProposalStore";

describe("TSC Startup Toolkit v2 — Core Calculation Engine", () => {
  it("guards against zero or negative contribution margin in Operating BEP", () => {
    expect(calculateOperatingBreakEven(1000000, 50000, 50000)).toBeNull();
    expect(calculateOperatingBreakEven(1000000, 40000, 50000)).toBeNull();
    expect(calculateOperatingBreakEven(1000000, 100000, 40000)).toBe(17);
  });

  it("computes Cash Break-Even correctly", () => {
    expect(calculateCashBreakEven(11000000, 110000)).toBe(100);
    expect(calculateCashBreakEven(11000000, 0)).toBeNull();
  });

  it("distinguishes Target Price from desired Margin", () => {
    expect(calculateTargetPrice(40000, 50)).toBe(80000);
    expect(calculateTargetPrice(40000, 100)).toBeNull();
  });

  it("calculates TAM, SAM, SOM accurately", () => {
    const res = calculateMarketSizing(1000, 100000, 50, 20, 100000);
    expect(res.tam).toBe(100_000_000);
    expect(res.sam).toBe(50_000_000);
    expect(res.som).toBe(10_000_000);
    expect(res.impliedSomUnits).toBe(100);
  });

  it("enforces Golden Rule TBD exclusion in cost summary", () => {
    const withTbd = [
      ...SAMPLE_PROPOSAL_1.costItems,
      {
        id: "tbd-1",
        name: "Unknown Freight",
        costType: "Fixed" as const,
        description: "Waiting quote",
        unit: "lần",
        qty: 1,
        unitCost: 999999,
        isTbd: true,
        evidenceStatus: "A" as const,
      },
    ];
    const fin = calculateFinancialMetrics({
      costItems: withTbd,
      contingencyPercent: 10,
      plannedProductionQty: 200,
      expectedSalesQty: 160,
      sellingPriceVnd: 110000,
      totalWorkingHours: 64,
    });
    expect(fin.costSummary.tbdItemCount).toBe(1);
    expect(calculateThreeScenarios(fin)).toHaveLength(3);
  });

  it("detects negative Sales Gap in Marketing Funnel", () => {
    const funnel = calculateMarketingFunnel(
      {
        positioning: "",
        channels: [],
        expectedReach: 1000,
        estimatedCrPercent: 5,
        marketingSpendVnd: 500000,
        newCustomersAcquired: 50,
        discountPercent: 0,
        bundleQty: 1,
      },
      120,
      100000,
      40000
    );
    expect(funnel.expectedOrders).toBe(50);
    expect(funnel.salesGap).toBe(-70);
    expect(funnel.isFunnelSufficient).toBe(false);
  });

  it("produces Ready for BOD scorecard for sample proposal", () => {
    const scorecard = evaluateProposalHealth(SAMPLE_PROPOSAL_1);
    expect(scorecard.totalScore).toBeGreaterThanOrEqual(75);
    expect(scorecard.grade).toBe("Ready for BOD");
  });
});
