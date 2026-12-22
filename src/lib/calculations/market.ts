export interface MarketSizingResult {
  tam: number;
  sam: number;
  som: number;
  impliedSomUnits: number | null;
}

/**
 * TAM = Potential Customers * ARPC
 * SAM = TAM * (samSharePercent / 100)
 * SOM = SAM * (somCapturePercent / 100)
 */
export function calculateMarketSizing(
  potentialCustomers: number,
  arpcVnd: number,
  samSharePercent: number,
  somCapturePercent: number,
  sellingPriceVnd?: number
): MarketSizingResult {
  const safeCustomers = Math.max(0, potentialCustomers);
  const safeArpc = Math.max(0, arpcVnd);
  const safeSamPct = Math.min(100, Math.max(0, samSharePercent));
  const safeSomPct = Math.min(100, Math.max(0, somCapturePercent));

  const tam = safeCustomers * safeArpc;
  const sam = tam * (safeSamPct / 100);
  const som = sam * (safeSomPct / 100);
  const impliedSomUnits =
    sellingPriceVnd && sellingPriceVnd > 0 ? Math.floor(som / sellingPriceVnd) : null;

  return { tam, sam, som, impliedSomUnits };
}

/**
 * CAGR = (Ending / Beginning)^(1/years) - 1
 */
export function calculateCagr(
  beginningValue: number,
  endingValue: number,
  years: number
): number | null {
  if (beginningValue <= 0 || endingValue < 0 || years <= 0) return null;
  return (Math.pow(endingValue / beginningValue, 1 / years) - 1) * 100;
}
