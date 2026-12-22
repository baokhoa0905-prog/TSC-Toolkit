"use client";

import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import { Plus, Trash2 } from "lucide-react";
import { useProposalStore } from "@/store/useProposalStore";
import {
  calculateFinancialMetrics,
  calculateTargetPrice,
  calculateThreeScenarios,
  calculateUnitEconomics,
  simulateWhatIf,
} from "@/lib/calculations";
import { fmtVnd } from "@/lib/utils/format";
import type { CostType, EvidenceStatus } from "@/types/proposal";

export function FinanceModule() {
  const proposal = useProposalStore((s) => s.getActiveProposal());
  const update = useProposalStore((s) => s.updateActiveProposal);

  const [costDelta, setCostDelta] = useState(0);
  const [priceDelta, setPriceDelta] = useState(0);
  const [sellThrough, setSellThrough] = useState(80);

  const fin = calculateFinancialMetrics({
    costItems: proposal.costItems,
    contingencyPercent: proposal.contingencyPercent,
    plannedProductionQty: proposal.plannedProductionQty,
    expectedSalesQty: proposal.expectedSalesQty,
    sellingPriceVnd: proposal.sellingPriceVnd,
    totalWorkingHours: proposal.operations.totalWorkingHours,
  });

  const scenarios = calculateThreeScenarios(fin);
  const whatIf = simulateWhatIf(fin, {
    materialCostDeltaPercent: costDelta,
    sellingPriceDeltaPercent: priceDelta,
    sellThroughOverridePercent: sellThrough,
  });
  const ue = calculateUnitEconomics(
    proposal.unitEconomics,
    proposal.marketing.marketingSpendVnd,
    proposal.marketing.newCustomersAcquired,
    fin.grossMarginPercent
  );
  const targetPrice =
    fin.productionCostPerUnit !== null
      ? calculateTargetPrice(fin.productionCostPerUnit, proposal.targetMarginInput)
      : null;

  const bepPoints = Array.from({ length: 6 }, (_, i) => {
    const q = Math.round((Math.max(10, fin.plannedQty) / 5) * i);
    return {
      qty: `${q} sp`,
      revenue: q * fin.sellingPrice,
      batchCost: fin.costSummary.totalProductionCost,
    };
  });

  return (
    <div className="space-y-6">
      {/* 5.1 Cost Breakdown */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              5.1 Itemized Cost Breakdown [REQ] — Golden Rule TBD Enforced
            </h2>
            <p className="text-xs text-slate-500">
              Tick <strong>TBD</strong> cho hạng mục chưa có báo giá thật — hệ thống loại khỏi tổng và cảnh báo thay vì làm sai lệch ngân sách bằng 0 ₫
            </p>
          </div>
          <button
            onClick={() =>
              update({
                costItems: [
                  ...proposal.costItems,
                  {
                    id: `c-${Date.now()}`,
                    name: "Hạng mục chi phí mới",
                    costType: "Variable",
                    description: "",
                    unit: "sp",
                    qty: proposal.plannedProductionQty,
                    unitCost: 0,
                    isTbd: true,
                    evidenceStatus: "A",
                  },
                ],
              })
            }
            className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
          >
            <Plus className="w-3.5 h-3.5" /> Thêm dòng chi phí
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="p-2 text-left">Hạng mục</th>
                <th className="p-2">Loại</th>
                <th className="p-2 text-right">SL</th>
                <th className="p-2 text-right">Đơn giá (₫)</th>
                <th className="p-2 text-center">TBD?</th>
                <th className="p-2 text-center">Evidence</th>
                <th className="p-2 text-right">Thành tiền</th>
                <th className="p-2"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {proposal.costItems.map((c, idx) => (
                <tr key={c.id} className={c.isTbd ? "bg-amber-50/70" : ""}>
                  <td className="p-2">
                    <input
                      value={c.name}
                      onChange={(e) => {
                        const next = [...proposal.costItems];
                        next[idx] = { ...c, name: e.target.value };
                        update({ costItems: next });
                      }}
                      className="w-full min-w-[170px] border rounded px-2 py-1"
                    />
                  </td>
                  <td className="p-2">
                    <select
                      value={c.costType}
                      onChange={(e) => {
                        const next = [...proposal.costItems];
                        next[idx] = { ...c, costType: e.target.value as CostType };
                        update({ costItems: next });
                      }}
                      className="border rounded px-1.5 py-1 bg-white"
                    >
                      {(["Variable", "Fixed", "One-time", "Contingency"] as const).map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </td>
                  <td className="p-2 text-right">
                    <input
                      type="number"
                      value={c.qty}
                      onChange={(e) => {
                        const next = [...proposal.costItems];
                        next[idx] = { ...c, qty: Number(e.target.value) || 0 };
                        update({ costItems: next });
                      }}
                      className="w-16 text-right border rounded px-1.5 py-1"
                    />
                  </td>
                  <td className="p-2 text-right">
                    <input
                      type="number"
                      value={c.unitCost}
                      onChange={(e) => {
                        const next = [...proposal.costItems];
                        next[idx] = { ...c, unitCost: Number(e.target.value) || 0 };
                        update({ costItems: next });
                      }}
                      className="w-24 text-right border rounded px-1.5 py-1"
                    />
                  </td>
                  <td className="p-2 text-center">
                    <input
                      type="checkbox"
                      checked={c.isTbd}
                      onChange={(e) => {
                        const next = [...proposal.costItems];
                        next[idx] = { ...c, isTbd: e.target.checked };
                        update({ costItems: next });
                      }}
                      className="accent-amber-600"
                    />
                  </td>
                  <td className="p-2 text-center">
                    <select
                      value={c.evidenceStatus}
                      onChange={(e) => {
                        const next = [...proposal.costItems];
                        next[idx] = { ...c, evidenceStatus: e.target.value as EvidenceStatus };
                        update({ costItems: next });
                      }}
                      className="border rounded px-1.5 py-0.5 font-bold bg-white"
                    >
                      {(["A", "R", "V", "T"] as const).map((ev) => (
                        <option key={ev} value={ev}>{ev}</option>
                      ))}
                    </select>
                  </td>
                  <td className="p-2 text-right font-bold">
                    {c.isTbd ? (
                      <span className="text-amber-700">TBD</span>
                    ) : (
                      fmtVnd(c.qty * c.unitCost)
                    )}
                  </td>
                  <td className="p-2 text-center">
                    <button
                      onClick={() =>
                        update({
                          costItems: proposal.costItems.filter((x) => x.id !== c.id),
                        })
                      }
                      className="text-slate-400 hover:text-rose-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-100 text-xs">
          <div className="p-2.5 rounded-lg bg-slate-50">
            Variable: <strong>{fmtVnd(fin.costSummary.variableTotal)}</strong>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-50">
            Fixed + One-time:{" "}
            <strong>{fmtVnd(fin.costSummary.fixedTotal + fin.costSummary.oneTimeTotal)}</strong>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-50">
            Contingency ({proposal.contingencyPercent}%):{" "}
            <strong>{fmtVnd(fin.costSummary.contingencyAmount)}</strong>
          </div>
          <div className="p-2.5 rounded-lg bg-indigo-50 text-indigo-900">
            TỔNG NGÂN SÁCH: <strong>{fmtVnd(fin.costSummary.totalProductionCost)}</strong>
          </div>
        </div>
      </div>

      {/* 5.2 Pricing & Break-Even Curve */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900">
            5.2 Pricing, Margin vs. Markup &amp; Capital Recovery
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <label className="block">
              <span className="font-semibold text-slate-600">Planned Qty</span>
              <input
                type="number"
                value={proposal.plannedProductionQty}
                onChange={(e) =>
                  update({ plannedProductionQty: Number(e.target.value) || 0 })
                }
                className="mt-1 w-full px-2.5 py-1.5 border rounded-lg"
              />
            </label>
            <label className="block">
              <span className="font-semibold text-slate-600">Expected Sales</span>
              <input
                type="number"
                value={proposal.expectedSalesQty}
                onChange={(e) => update({ expectedSalesQty: Number(e.target.value) || 0 })}
                className="mt-1 w-full px-2.5 py-1.5 border rounded-lg"
              />
            </label>
            <label className="block">
              <span className="font-semibold text-slate-600">Selling Price (₫)</span>
              <input
                type="number"
                value={proposal.sellingPriceVnd}
                onChange={(e) => update({ sellingPriceVnd: Number(e.target.value) || 0 })}
                className="mt-1 w-full px-2.5 py-1.5 border rounded-lg font-bold text-indigo-700"
              />
            </label>
            <label className="block">
              <span className="font-semibold text-slate-600">Contingency (%)</span>
              <input
                type="number"
                value={proposal.contingencyPercent}
                onChange={(e) => update({ contingencyPercent: Number(e.target.value) || 0 })}
                className="mt-1 w-full px-2.5 py-1.5 border rounded-lg"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
            <div className="p-3 rounded-xl bg-slate-50">
              <div className="text-slate-500">Contribution Margin</div>
              <div className="text-sm font-bold">
                {fmtVnd(fin.contributionMarginPerUnit)} (
                {fin.contributionMarginPercent?.toFixed(1) ?? "N/A"}%)
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50">
              <div className="text-slate-500">Markup on Cost</div>
              <div className="text-sm font-bold">
                {fin.markupPercent !== null ? `${fin.markupPercent.toFixed(1)}%` : "N/A"}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50">
              <div className="text-slate-500">Cost-to-Price Ratio</div>
              <div className="text-sm font-bold">
                {fin.costToPriceRatioPercent !== null
                  ? `${fin.costToPriceRatioPercent.toFixed(1)}%`
                  : "N/A"}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-indigo-50">
              <div className="text-indigo-600">Cash Break-Even</div>
              <div className="text-sm font-extrabold text-indigo-900">
                {fin.cashBreakEvenQty ?? "N/A"} sp
              </div>
            </div>
            <div className="p-3 rounded-xl bg-amber-50">
              <div className="text-amber-700">Unsold Stock Cost</div>
              <div className="text-sm font-bold text-amber-900">
                {fmtVnd(fin.estimatedUnsoldInventoryCost)}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-emerald-50">
              <div className="text-emerald-700">Net / Working Hour</div>
              <div className="text-sm font-bold text-emerald-900">
                {fmtVnd(fin.netProceedsPerWorkingHour)}/giờ
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl border border-indigo-100 bg-indigo-50/40 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-700">Target Price cho biên lãi:</span>
              <input
                type="number"
                min={5}
                max={90}
                value={proposal.targetMarginInput}
                onChange={(e) => update({ targetMarginInput: Number(e.target.value) || 0 })}
                className="w-14 px-2 py-1 border rounded bg-white text-center font-bold"
              />
              %
            </div>
            <strong className="text-indigo-700 text-sm">{fmtVnd(targetPrice)}</strong>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <h2 className="text-base font-bold text-slate-900">
            Biểu đồ Điểm Hòa Vốn (Revenue vs. Batch Cash Outlay)
          </h2>
          <div className="h-64 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={bepPoints}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="qty" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v) => fmtVnd(Number(v))} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  name="Doanh thu"
                  stroke="#10b981"
                  strokeWidth={2.5}
                />
                <Line
                  type="monotone"
                  dataKey="batchCost"
                  name="Tổng vốn lô"
                  stroke="#ef4444"
                  strokeDasharray="6 4"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 5.3 Scenarios & What-If */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <h2 className="text-base font-bold text-slate-900">
            5.3 Standardized 3-Scenario Matrix (50% / 80% / 100%)
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="p-2 text-left">Kịch bản</th>
                  <th className="p-2 text-right">Bán</th>
                  <th className="p-2 text-right">Doanh thu</th>
                  <th className="p-2 text-right">Lợi nhuận ròng</th>
                  <th className="p-2 text-right">ROI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {scenarios.map((s) => (
                  <tr
                    key={s.label}
                    className={s.sellThroughRate === 80 ? "bg-indigo-50/50 font-semibold" : ""}
                  >
                    <td className="p-2">{s.label}</td>
                    <td className="p-2 text-right">{s.expectedSalesQty}</td>
                    <td className="p-2 text-right">{fmtVnd(s.expectedRevenue)}</td>
                    <td
                      className={`p-2 text-right font-bold ${
                        s.netProceeds >= 0 ? "text-emerald-700" : "text-rose-700"
                      }`}
                    >
                      {fmtVnd(s.netProceeds)}
                    </td>
                    <td className="p-2 text-right">
                      {s.roiPercent !== null ? `${s.roiPercent.toFixed(1)}%` : "N/A"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <h2 className="text-base font-bold text-slate-900">What-If Stress-Test Simulator</h2>
          <div className="space-y-2.5 text-xs">
            <label className="block">
              <div className="flex justify-between font-medium">
                <span>Biến động chi phí nguyên vật liệu</span>
                <strong className="text-indigo-700">
                  {costDelta > 0 ? `+${costDelta}%` : `${costDelta}%`}
                </strong>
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
                <strong className="text-indigo-700">
                  {priceDelta > 0 ? `+${priceDelta}%` : `${priceDelta}%`}
                </strong>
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
                <strong className="text-indigo-700">{sellThrough}%</strong>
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
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-xs text-center">
            <div className="p-2.5 rounded-lg bg-slate-50">
              <div className="text-slate-500">Lợi nhuận mới</div>
              <div
                className={`text-sm font-extrabold ${
                  whatIf.adjustedNetProceeds >= 0 ? "text-emerald-700" : "text-rose-700"
                }`}
              >
                {fmtVnd(whatIf.adjustedNetProceeds)}
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50">
              <div className="text-slate-500">Chênh lệch</div>
              <div
                className={`text-sm font-bold ${
                  whatIf.netProceedsDelta >= 0 ? "text-emerald-700" : "text-rose-700"
                }`}
              >
                {whatIf.netProceedsDelta >= 0 ? "+" : ""}
                {fmtVnd(whatIf.netProceedsDelta)}
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50">
              <div className="text-slate-500">Cash BEP mới</div>
              <div className="text-sm font-extrabold text-indigo-700">
                {whatIf.adjustedCashBep ?? "N/A"} sp
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5.4 Unit Economics */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
        <h2 className="text-base font-bold text-slate-900">
          5.4 Optional Startup Unit Economics (Recurring / Digital / Retail Line)
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-slate-50">
            <div className="text-slate-500">CAC</div>
            <div className="text-sm font-bold">{fmtVnd(ue.cac)}</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50">
            <div className="text-slate-500">LTV</div>
            <div className="text-sm font-bold">{fmtVnd(ue.ltv)}</div>
          </div>
          <div
            className={`p-3 rounded-xl ${
              (ue.ltvCacRatio ?? 0) >= 3
                ? "bg-emerald-50 text-emerald-800"
                : "bg-amber-50 text-amber-800"
            }`}
          >
            <div>LTV / CAC (Chuẩn ≥ 3:1)</div>
            <div className="text-sm font-extrabold">
              {ue.ltvCacRatio !== null ? `${ue.ltvCacRatio.toFixed(1)}x` : "N/A"} ·{" "}
              {ue.healthStatus}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50">
            <div className="text-slate-500">CAC Payback</div>
            <div className="text-sm font-bold">
              {ue.paybackMonths !== null ? `${ue.paybackMonths.toFixed(1)} tháng` : "N/A"}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50">
            <div className="text-slate-500">Retention / Churn</div>
            <div className="text-sm font-bold">
              {ue.retentionRatePercent !== null
                ? `${ue.retentionRatePercent.toFixed(0)}% / ${ue.churnRatePercent?.toFixed(0)}%`
                : "N/A"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
