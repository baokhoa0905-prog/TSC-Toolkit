import type { CostLineItem } from "@/types/proposal";

export interface CostSummary {
  variableTotal: number;
  fixedTotal: number;
  oneTimeTotal: number;
  subtotalBeforeContingency: number;
  contingencyAmount: number;
  totalProductionCost: number;
  tbdItemCount: number;
}

export interface FinancialMetrics {
  costSummary: CostSummary;
  plannedQty: number;
  expectedSalesQty: number;
  sellThroughPercent: number;
  sellingPrice: number;
  productionCostPerUnit: number | null;
  variableCostPerUnit: number | null;
  contributionMarginPerUnit: number | null;
  contributionMarginPercent: number | null;
  markupPercent: number | null;
  costToPriceRatioPercent: number | null;
  grossMarginPercent: number | null;
  operatingBreakEvenQty: number | null;
  cashBreakEvenQty: number | null;
  estimatedUnsoldInventoryCost: number;
  expectedRevenue: number;
  expectedNetProceeds: number;
  netFundraisingMarginPercent: number | null;
  roiOnCapitalOutlayPercent: number | null;
  netProceedsPerWorkingHour: number | null;
}

export interface ScenarioRow {
  label: "Pessimistic (50%)" | "Realistic (80%)" | "Optimistic (100%)";
  sellThroughRate: number;
  expectedSalesQty: number;
  expectedRevenue: number;
  totalExpenses: number;
  unsoldInventoryValue: number;
  netProceeds: number;
  roiPercent: number | null;
}

export function summarizeCosts(
  items: CostLineItem[],
  contingencyPercent: number
): CostSummary {
  let variableTotal = 0;
  let fixedTotal = 0;
  let oneTimeTotal = 0;
  let explicitContingency = 0;
  let tbdItemCount = 0;

  for (const item of items) {
    if (item.isTbd) {
      tbdItemCount += 1;
      continue;
    }
    const lineTotal = Math.max(0, item.qty) * Math.max(0, item.unitCost);
    if (item.costType === "Variable") variableTotal += lineTotal;
    else if (item.costType === "Fixed") fixedTotal += lineTotal;
    else if (item.costType === "One-time") oneTimeTotal += lineTotal;
    else if (item.costType === "Contingency") explicitContingency += lineTotal;
  }

  const subtotalBeforeContingency = variableTotal + fixedTotal + oneTimeTotal;
  const contingencyAmount =
    explicitContingency > 0
      ? explicitContingency
      : Math.round(subtotalBeforeContingency * (Math.max(0, contingencyPercent) / 100));

  const totalProductionCost = subtotalBeforeContingency + contingencyAmount;

  return {
    variableTotal,
    fixedTotal,
    oneTimeTotal,
    subtotalBeforeContingency,
    contingencyAmount,
    totalProductionCost,
    tbdItemCount,
  };
}

/**
 * Target Price = Unit Cost / (1 - Target Margin)
 */
export function calculateTargetPrice(
  unitCost: number,
  targetMarginPercent: number
): number | null {
  if (unitCost < 0 || targetMarginPercent < 0 || targetMarginPercent >= 100) {
    return null;
  }
  return Math.ceil(unitCost / (1 - targetMarginPercent / 100));
}

/**
 * Operating Break-Even Qty = Total Fixed Costs / (Selling Price - Variable Cost per Unit)
 */
export function calculateOperatingBreakEven(
  fixedCosts: number,
  sellingPrice: number,
  variableCostPerUnit: number
): number | null {
  const cm = sellingPrice - variableCostPerUnit;
  if (fixedCosts < 0 || sellingPrice <= 0 || variableCostPerUnit < 0 || cm <= 0) {
    return null;
  }
  return Math.ceil(fixedCosts / cm);
}

/**
 * Cash Break-Even Qty = Total Production Cost / Selling Price
 * Minimum units sold to recover 100% of total batch cash outlay.
 */
export function calculateCashBreakEven(
  totalProductionCost: number,
  sellingPrice: number
): number | null {
  if (totalProductionCost < 0 || sellingPrice <= 0) return null;
  return Math.ceil(totalProductionCost / sellingPrice);
}

export function calculateFinancialMetrics(params: {
  costItems: CostLineItem[];
  contingencyPercent: number;
  plannedProductionQty: number;
  expectedSalesQty: number;
  sellingPriceVnd: number;
  totalWorkingHours: number;
}): FinancialMetrics {
  const costSummary = summarizeCosts(params.costItems, params.contingencyPercent);
  const plannedQty = Math.max(0, params.plannedProductionQty);
  const expectedSalesQty = Math.min(plannedQty, Math.max(0, params.expectedSalesQty));
  const sellingPrice = Math.max(0, params.sellingPriceVnd);

  const sellThroughPercent = plannedQty > 0 ? (expectedSalesQty / plannedQty) * 100 : 0;
  const productionCostPerUnit =
    plannedQty > 0 ? costSummary.totalProductionCost / plannedQty : null;
  const variableCostPerUnit =
    plannedQty > 0 ? costSummary.variableTotal / plannedQty : null;

  const contributionMarginPerUnit =
    variableCostPerUnit !== null ? sellingPrice - variableCostPerUnit : null;
  const contributionMarginPercent =
    contributionMarginPerUnit !== null && sellingPrice > 0
      ? (contributionMarginPerUnit / sellingPrice) * 100
      : null;

  const markupPercent =
    productionCostPerUnit !== null && productionCostPerUnit > 0
      ? ((sellingPrice - productionCostPerUnit) / productionCostPerUnit) * 100
      : null;

  const costToPriceRatioPercent =
    productionCostPerUnit !== null && sellingPrice > 0
      ? (productionCostPerUnit / sellingPrice) * 100
      : null;

  const expectedRevenue = sellingPrice * expectedSalesQty;
  const cogsForSoldUnits =
    variableCostPerUnit !== null ? variableCostPerUnit * expectedSalesQty : 0;
  const grossMarginPercent =
    expectedRevenue > 0
      ? ((expectedRevenue - cogsForSoldUnits) / expectedRevenue) * 100
      : null;

  const totalFixedBucket = costSummary.fixedTotal + costSummary.oneTimeTotal;
  const operatingBreakEvenQty =
    variableCostPerUnit !== null
      ? calculateOperatingBreakEven(totalFixedBucket, sellingPrice, variableCostPerUnit)
      : null;

  const cashBreakEvenQty = calculateCashBreakEven(
    costSummary.totalProductionCost,
    sellingPrice
  );

  const unsoldUnits = Math.max(0, plannedQty - expectedSalesQty);
  const estimatedUnsoldInventoryCost =
    variableCostPerUnit !== null ? Math.round(unsoldUnits * variableCostPerUnit) : 0;

  const expectedNetProceeds = expectedRevenue - costSummary.totalProductionCost;

  const netFundraisingMarginPercent =
    expectedRevenue > 0 ? (expectedNetProceeds / expectedRevenue) * 100 : null;

  const roiOnCapitalOutlayPercent =
    costSummary.totalProductionCost > 0
      ? (expectedNetProceeds / costSummary.totalProductionCost) * 100
      : null;

  const netProceedsPerWorkingHour =
    params.totalWorkingHours > 0
      ? expectedNetProceeds / params.totalWorkingHours
      : null;

  return {
    costSummary,
    plannedQty,
    expectedSalesQty,
    sellThroughPercent,
    sellingPrice,
    productionCostPerUnit,
    variableCostPerUnit,
    contributionMarginPerUnit,
    contributionMarginPercent,
    markupPercent,
    costToPriceRatioPercent,
    grossMarginPercent,
    operatingBreakEvenQty,
    cashBreakEvenQty,
    estimatedUnsoldInventoryCost,
    expectedRevenue,
    expectedNetProceeds,
    netFundraisingMarginPercent,
    roiOnCapitalOutlayPercent,
    netProceedsPerWorkingHour,
  };
}

/**
 * Standardized BOD 3-Scenario Financial Matrix (Locked at 50% / 80% / 100%)
 */
export function calculateThreeScenarios(metrics: FinancialMetrics): ScenarioRow[] {
  const benchmarks: Array<{
    label: ScenarioRow["label"];
    rate: number;
  }> = [
    { label: "Pessimistic (50%)", rate: 0.5 },
    { label: "Realistic (80%)", rate: 0.8 },
    { label: "Optimistic (100%)", rate: 1.0 },
  ];

  return benchmarks.map(({ label, rate }) => {
    const qty = Math.round(metrics.plannedQty * rate);
    const revenue = qty * metrics.sellingPrice;
    const expenses = metrics.costSummary.totalProductionCost;
    const unsoldUnits = Math.max(0, metrics.plannedQty - qty);
    const unsoldValue =
      metrics.variableCostPerUnit !== null
        ? Math.round(unsoldUnits * metrics.variableCostPerUnit)
        : 0;
    const netProceeds = revenue - expenses;
    const roiPercent = expenses > 0 ? (netProceeds / expenses) * 100 : null;

    return {
      label,
      sellThroughRate: rate * 100,
      expectedSalesQty: qty,
      expectedRevenue: revenue,
      totalExpenses: expenses,
      unsoldInventoryValue: unsoldValue,
      netProceeds,
      roiPercent,
    };
  });
}

/**
 * What-If Stress-Test Simulator
 */
export function simulateWhatIf(
  base: FinancialMetrics,
  deltas: {
    materialCostDeltaPercent: number; // e.g. +15
    sellingPriceDeltaPercent: number; // e.g. -10
    sellThroughOverridePercent: number; // e.g. 65
  }
) {
  const adjustedVariableTotal =
    base.costSummary.variableTotal * (1 + deltas.materialCostDeltaPercent / 100);
  const fixedAndOther =
    base.costSummary.fixedTotal +
    base.costSummary.oneTimeTotal +
    base.costSummary.contingencyAmount;
  const adjustedTotalCost = adjustedVariableTotal + fixedAndOther;
  const adjustedPrice = Math.max(
    0,
    base.sellingPrice * (1 + deltas.sellingPriceDeltaPercent / 100)
  );
  const adjustedSalesQty = Math.round(
    base.plannedQty * (Math.min(100, Math.max(0, deltas.sellThroughOverridePercent)) / 100)
  );
  const adjustedRevenue = adjustedSalesQty * adjustedPrice;
  const adjustedNetProceeds = adjustedRevenue - adjustedTotalCost;
  const adjustedCashBep = calculateCashBreakEven(adjustedTotalCost, adjustedPrice);
  const adjustedRoi =
    adjustedTotalCost > 0 ? (adjustedNetProceeds / adjustedTotalCost) * 100 : null;

  return {
    adjustedTotalCost: Math.round(adjustedTotalCost),
    adjustedPrice: Math.round(adjustedPrice),
    adjustedSalesQty,
    adjustedRevenue: Math.round(adjustedRevenue),
    adjustedNetProceeds: Math.round(adjustedNetProceeds),
    netProceedsDelta: Math.round(adjustedNetProceeds - base.expectedNetProceeds),
    adjustedCashBep,
    adjustedRoi,
  };
}
