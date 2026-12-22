import type { MarketingFunnelInput } from "@/types/proposal";

export interface MarketingFunnelResult {
  expectedOrders: number;
  salesGap: number; // Expected Orders - Target Sales Qty
  isFunnelSufficient: boolean;
  roas: number | null;
  discountedPrice: number;
  discountedMarginPercent: number | null;
}

/**
 * Links Section 06 (Marketing Funnel) directly to Section 05 (Financial Target)
 */
export function calculateMarketingFunnel(
  input: MarketingFunnelInput,
  targetSalesQty: number,
  sellingPriceVnd: number,
  variableCostPerUnit: number | null
): MarketingFunnelResult {
  const expectedOrders = Math.round(
    Math.max(0, input.expectedReach) * (Math.max(0, input.estimatedCrPercent) / 100)
  );
  const salesGap = expectedOrders - Math.max(0, targetSalesQty);
  const isFunnelSufficient = salesGap >= 0;

  const expectedRevenue = expectedOrders * Math.max(0, sellingPriceVnd);
  const roas =
    input.marketingSpendVnd > 0 ? expectedRevenue / input.marketingSpendVnd : null;

  const discountedPrice = Math.round(
    Math.max(0, sellingPriceVnd) * (1 - Math.min(100, Math.max(0, input.discountPercent)) / 100)
  );
  const discountedMarginPercent =
    variableCostPerUnit !== null && discountedPrice > 0
      ? ((discountedPrice - variableCostPerUnit) / discountedPrice) * 100
      : null;

  return {
    expectedOrders,
    salesGap,
    isFunnelSufficient,
    roas,
    discountedPrice,
    discountedMarginPercent,
  };
}
