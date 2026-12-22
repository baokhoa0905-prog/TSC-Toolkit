"use client";

import { useState } from "react";
import { useProposalStore } from "@/store/useProposalStore";
import {
  calculateFinancialMetrics,
  calculateMarketingFunnel,
  calculateThreeScenarios,
  evaluateProposalHealth,
  simulateWhatIf,
} from "@/lib/calculations";
import { exportProposalToMarkdown } from "@/lib/export/markdownExport";

const fmtVnd = (n: number | null) =>
  n === null ? "TBD" : `${Math.round(n).toLocaleString("vi-VN")} ₫`;

export default function HomePage() {
  const proposal = useProposalStore((s) => s.getActiveProposal());
  const update = useProposalStore((s) => s.updateActiveProposal);

  const [costDelta, setCostDelta] = useState(0);
  const [priceDelta, setPriceDelta] = useState(0);
  const [sellThrough, setSellThrough] = useState(80);
  const [copied, setCopied] = useState(false);

  const finance = calculateFinancialMetrics({
    costItems: proposal.costItems,
    contingencyPercent: proposal.contingencyPercent,
    plannedProductionQty: proposal.plannedProductionQty,
    expectedSalesQty: proposal.expectedSalesQty,
    sellingPriceVnd: proposal.sellingPriceVnd,
    totalWorkingHours: proposal.operations.totalWorkingHours,
  });

  const scenarios = calculateThreeScenarios(finance);
  const funnel = calculateMarketingFunnel(
    proposal.marketing,
    proposal.expectedSalesQty,
    proposal.sellingPriceVnd,
    finance.variableCostPerUnit
  );
  const health = evaluateProposalHealth(proposal);
  const whatIf = simulateWhatIf(finance, {
    materialCostDeltaPercent: costDelta,
    sellingPriceDeltaPercent: priceDelta,
    sellThroughOverridePercent: sellThrough,
  });

  const handleCopyMarkdown = async () => {
    const md = exportProposalToMarkdown(proposal);
    await navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen max-w-6xl mx-auto p-6 space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            TSC · Event Department · Product Development
          </p>
          <h1 className="text-2xl font-bold text-slate-900">
            {proposal.productCode} — {proposal.productName}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-xl bg-indigo-50 border border-indigo-200 text-right">
            <div className="text-xs text-indigo-600 font-medium">Feasibility Score</div>
            <div className="text-xl font-bold text-indigo-900">
              {health.totalScore}/100 · {health.grade}
            </div>
          </div>
          <button
            onClick={handleCopyMarkdown}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition"
          >
            {copied ? "Đã copy Markdown!" : "Export Proposal (.md)"}
          </button>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <div className="text-xs text-slate-500">Tổng vốn đầu tư lô</div>
          <div className="text-xl font-bold text-slate-900 mt-1">
            {fmtVnd(finance.costSummary.totalProductionCost)}
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <div className="text-xs text-slate-500">Lợi nhuận ròng (Realistic)</div>
          <div className="text-xl font-bold text-emerald-600 mt-1">
            {fmtVnd(finance.expectedNetProceeds)}
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <div className="text-xs text-slate-500">Cash Break-Even</div>
          <div className="text-xl font-bold text-slate-900 mt-1">
            {finance.cashBreakEvenQty ?? "N/A"} sản phẩm
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <div className="text-xs text-slate-500">Marketing Sales Gap</div>
          <div
            className={`text-xl font-bold mt-1 ${
              funnel.isFunnelSufficient ? "text-emerald-600" : "text-rose-600"
            }`}
          >
            {funnel.salesGap >= 0 ? `+${funnel.salesGap}` : funnel.salesGap} đơn
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            What-If Stress-Test Simulator
          </h2>
          <div className="space-y-3 text-sm">
            <label className="block">
              <div className="flex justify-between font-medium">
                <span>Biến động giá nguyên vật liệu</span>
                <span>{costDelta > 0 ? `+${costDelta}%` : `${costDelta}%`}</span>
              </div>
              <input
                type="range"
                min={-30}
                max={50}
                value={costDelta}
                onChange={(e) => setCostDelta(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </label>
            <label className="block">
              <div className="flex justify-between font-medium">
                <span>Biến động giá bán</span>
                <span>{priceDelta > 0 ? `+${priceDelta}%` : `${priceDelta}%`}</span>
              </div>
              <input
                type="range"
                min={-30}
                max={30}
                value={priceDelta}
                onChange={(e) => setPriceDelta(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </label>
            <label className="block">
              <div className="flex justify-between font-medium">
                <span>Tỷ lệ bán ra (Sell-through)</span>
                <span>{sellThrough}%</span>
              </div>
              <input
                type="range"
                min={30}
                max={100}
                value={sellThrough}
                onChange={(e) => setSellThrough(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </label>
          </div>
          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100 text-sm">
            <div>
              <span className="text-slate-500">Lợi nhuận ròng mô phỏng:</span>
              <div className="font-bold text-lg text-slate-900">
                {fmtVnd(whatIf.adjustedNetProceeds)}
              </div>
            </div>
            <div>
              <span className="text-slate-500">Cash BEP mới:</span>
              <div className="font-bold text-lg text-slate-900">
                {whatIf.adjustedCashBep ?? "N/A"} sp
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
          <h2 className="text-lg font-bold text-slate-900">
            Proposal Health Check (BOD Pre-Flight)
          </h2>
          <ul className="space-y-2 text-sm">
            {health.issues.map((issue) => (
              <li
                key={issue.code}
                className={`p-3 rounded-xl border ${
                  issue.severity === "blocker"
                    ? "bg-rose-50 border-rose-200 text-rose-800"
                    : issue.severity === "warning"
                    ? "bg-amber-50 border-amber-200 text-amber-800"
                    : "bg-emerald-50 border-emerald-200 text-emerald-800"
                }`}
              >
                <span className="font-semibold">[{issue.section}]</span> {issue.message}
              </li>
            ))}
          </ul>
          <div className="pt-2">
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Điều chỉnh nhanh Giá bán dự kiến (VND)
            </label>
            <input
              type="number"
              value={proposal.sellingPriceVnd}
              onChange={(e) => update({ sellingPriceVnd: Number(e.target.value) })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
        </div>
      </section>

      <section className="bg-white p-5 rounded-2xl border border-slate-200">
        <h2 className="text-lg font-bold text-slate-900 mb-3">
          Standardized 3-Scenario Financial Matrix (50% / 80% / 100%)
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="p-3">Kịch bản</th>
                <th className="p-3 text-right">Sản lượng bán</th>
                <th className="p-3 text-right">Doanh thu</th>
                <th className="p-3 text-right">Tổng chi phí</th>
                <th className="p-3 text-right">Lợi nhuận ròng</th>
                <th className="p-3 text-right">ROI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {scenarios.map((s) => (
                <tr key={s.label}>
                  <td className="p-3 font-medium">{s.label}</td>
                  <td className="p-3 text-right">{s.expectedSalesQty}</td>
                  <td className="p-3 text-right">{fmtVnd(s.expectedRevenue)}</td>
                  <td className="p-3 text-right">{fmtVnd(s.totalExpenses)}</td>
                  <td className="p-3 text-right font-semibold">{fmtVnd(s.netProceeds)}</td>
                  <td className="p-3 text-right">
                    {s.roiPercent !== null ? `${s.roiPercent.toFixed(1)}%` : "N/A"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
