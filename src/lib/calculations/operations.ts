import type { OperationsInput, SupplierQuote } from "@/types/proposal";

export const SUPPLIER_WEIGHTS = {
  priceScore: 0.25,
  qualityScore: 0.3,
  leadTimeScore: 0.2,
  moqScore: 0.15,
  communicationScore: 0.1,
};

/**
 * Weighted Supplier Reliability Score (0-100)
 */
export function calculateSupplierScore(supplier: SupplierQuote): number {
  const weighted =
    supplier.priceScore * SUPPLIER_WEIGHTS.priceScore +
    supplier.qualityScore * SUPPLIER_WEIGHTS.qualityScore +
    supplier.leadTimeScore * SUPPLIER_WEIGHTS.leadTimeScore +
    supplier.moqScore * SUPPLIER_WEIGHTS.moqScore +
    supplier.communicationScore * SUPPLIER_WEIGHTS.communicationScore;

  return Math.round((weighted / 5) * 100);
}

export function calculateOperationsCapacity(
  ops: OperationsInput,
  plannedQty: number
) {
  const availableManHours =
    Math.max(0, ops.workersCount) *
    Math.max(0, ops.availableDays) *
    Math.max(0, ops.hoursPerDayPerWorker);

  const maxDailyOutput =
    ops.minutesPerUnitDiy > 0
      ? Math.floor(
          (ops.workersCount * ops.hoursPerDayPerWorker * 60) / ops.minutesPerUnitDiy
        )
      : null;

  const maxTotalCapacity =
    maxDailyOutput !== null ? maxDailyOutput * Math.max(0, ops.availableDays) : null;

  const requiredBatchHours =
    ops.minutesPerUnitDiy > 0 ? (plannedQty * ops.minutesPerUnitDiy) / 60 : 0;

  const utilizationPercent =
    availableManHours > 0 ? (requiredBatchHours / availableManHours) * 100 : null;

  return {
    availableManHours,
    maxDailyOutput,
    maxTotalCapacity,
    requiredBatchHours: Number(requiredBatchHours.toFixed(1)),
    utilizationPercent:
      utilizationPercent !== null ? Number(utilizationPercent.toFixed(1)) : null,
  };
}
