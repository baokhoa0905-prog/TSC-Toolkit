"use client";

import { useProposalStore } from "@/store/useProposalStore";
import { calculateFinancialMetrics, calculateMarketingFunnel } from "@/lib/calculations";
import { fmtVnd } from "@/lib/utils/format";

const ALL_CHANNELS = ["Facebook", "Instagram", "TikTok", "Pre-order Form", "Event Booth", "Email / Club Network"];

export function MarketingModule() {
  const proposal = useProposalStore((s) => s.getActiveProposal());
  const update = useProposalStore((s) => s.updateActiveProposal);

  const fin = calculateFinancialMetrics({
    costItems: proposal.costItems,
    contingencyPercent: proposal.contingencyPercent,
    plannedProductionQty: proposal.plannedProductionQty,
    expectedSalesQty: proposal.expectedSalesQty,
    sellingPriceVnd: proposal.sellingPriceVnd,
    totalWorkingHours: proposal.operations.totalWorkingHours,
  });

  const funnel = calculateMarketingFunnel(
    proposal.marketing,
    proposal.expectedSalesQty,
    proposal.sellingPriceVnd,
    fin.variableCostPerUnit
  );

  const toggleChannel = (ch: string) => {
    const exists = proposal.marketing.channels.includes(ch);
    const next = exists
      ? proposal.marketing.channels.filter((x) => x !== ch)
      : [...proposal.marketing.channels, ch];
    update({ marketing: { ...proposal.marketing, channels: next } });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Section 06 · Marketing Funnel Reality Check
            </h2>
            <p className="text-xs text-slate-500">
              Expected Orders = Reach × Est. CR% · Sales Gap = Expected Orders − Target Sales (Section 05)
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <label className="block">
              <span className="font-semibold text-slate-600">Expected Reach (lượt tiếp cận)</span>
              <input
                type="number"
                value={proposal.marketing.expectedReach}
                onChange={(e) =>
                  update({
                    marketing: {
                      ...proposal.marketing,
                      expectedReach: Number(e.target.value) || 0,
                    },
                  })
                }
                className="mt-1 w-full px-3 py-2 border rounded-lg"
              />
            </label>
            <label className="block">
              <span className="font-semibold text-slate-600">Est. Conversion Rate (%)</span>
              <input
                type="number"
                step={0.1}
                value={proposal.marketing.estimatedCrPercent}
                onChange={(e) =>
                  update({
                    marketing: {
                      ...proposal.marketing,
                      estimatedCrPercent: Number(e.target.value) || 0,
                    },
                  })
                }
                className="mt-1 w-full px-3 py-2 border rounded-lg"
              />
            </label>
            <label className="block">
              <span className="font-semibold text-slate-600">Marketing Spend (₫)</span>
              <input
                type="number"
                value={proposal.marketing.marketingSpendVnd}
                onChange={(e) =>
                  update({
                    marketing: {
                      ...proposal.marketing,
                      marketingSpendVnd: Number(e.target.value) || 0,
                    },
                  })
                }
                className="mt-1 w-full px-3 py-2 border rounded-lg"
              />
            </label>
            <label className="block">
              <span className="font-semibold text-slate-600">Promo / Early-Bird Discount (%)</span>
              <input
                type="number"
                value={proposal.marketing.discountPercent}
                onChange={(e) =>
                  update({
                    marketing: {
                      ...proposal.marketing,
                      discountPercent: Number(e.target.value) || 0,
                    },
                  })
                }
                className="mt-1 w-full px-3 py-2 border rounded-lg"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div
              className={`p-4 rounded-xl border ${
                funnel.isFunnelSufficient
                  ? "bg-emerald-50 border-emerald-200"
                  : "bg-rose-50 border-rose-200"
              }`}
            >
              <div className="text-xs font-medium text-slate-600">Sales Gap Check</div>
              <div
                className={`text-2xl font-extrabold ${
                  funnel.isFunnelSufficient ? "text-emerald-700" : "text-rose-700"
                }`}
              >
                {funnel.salesGap >= 0 ? `+${funnel.salesGap}` : funnel.salesGap} đơn
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Phễu dự kiến: {funnel.expectedOrders} / Mục tiêu: {fin.expectedSalesQty}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200">
              <div className="text-xs font-medium text-indigo-700">ROAS &amp; Giá sau khuyến mãi</div>
              <div className="text-2xl font-extrabold text-indigo-900">
                {funnel.roas !== null ? `${funnel.roas.toFixed(1)}x` : "N/A"} ROAS
              </div>
              <div className="text-[11px] text-indigo-700 mt-0.5">
                Giá KM: {fmtVnd(funnel.discountedPrice)} (CM:{" "}
                {funnel.discountedMarginPercent?.toFixed(1) ?? "N/A"}%)
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900">
            Brand Positioning &amp; Distribution Channels
          </h2>
          <label className="block text-xs">
            <span className="font-semibold text-slate-600">Key Selling Message / Hook</span>
            <textarea
              rows={3}
              value={proposal.marketing.positioning}
              onChange={(e) =>
                update({
                  marketing: { ...proposal.marketing, positioning: e.target.value },
                })
              }
              className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </label>
          <div>
            <div className="text-xs font-semibold text-slate-600 mb-2">Kênh phân phối &amp; truyền thông</div>
            <div className="flex flex-wrap gap-2">
              {ALL_CHANNELS.map((ch) => {
                const active = proposal.marketing.channels.includes(ch);
                return (
                  <button
                    key={ch}
                    onClick={() => toggleChannel(ch)}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition ${
                      active
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {ch}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
