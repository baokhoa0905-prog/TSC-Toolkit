import type { MarketingFunnelInput } from "@/types/proposal";

export interface MarketingFunnelResult {
  expectedOrders: number;
  salesGap: number;
  isFunnelSufficient: boolean;
  roas: number | null;
  discountedPrice: number;
  discountedMarginPercent: number | null;
  bundlePrice: number;
}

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

  const discountFactor = 1 - Math.min(100, Math.max(0, input.discountPercent)) / 100;
  const discountedPrice = Math.round(Math.max(0, sellingPriceVnd) * discountFactor);
  const discountedMarginPercent =
    variableCostPerUnit !== null && discountedPrice > 0
      ? ((discountedPrice - variableCostPerUnit) / discountedPrice) * 100
      : null;

  const bundlePrice = Math.round(
    Math.max(1, input.bundleQty) * discountedPrice
  );

  return {
    expectedOrders,
    salesGap,
    isFunnelSufficient,
    roas,
    discountedPrice,
    discountedMarginPercent,
    bundlePrice,
  };
}
