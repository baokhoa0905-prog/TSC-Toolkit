"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { ArrowRight } from "lucide-react";
import { useProposalStore } from "@/store/useProposalStore";
import {
  calculateFinancialMetrics,
  calculateMarketingFunnel,
  calculateOpportunityScore,
  evaluateProposalHealth,
} from "@/lib/calculations";
import { fmtVnd } from "@/lib/utils/format";
import type { DevelopmentStage, ProductCategory, ProductionMode, Recommendation } from "@/types/proposal";

export function DashboardModule() {
  const proposal = useProposalStore((s) => s.getActiveProposal());
  const update = useProposalStore((s) => s.updateActiveProposal);
  const setActiveTab = useProposalStore((s) => s.setActiveTab);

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
  const health = evaluateProposalHealth(proposal);
  const oppScore = calculateOpportunityScore(proposal.opportunityScore);

  const evCounts = { A: 0, R: 0, V: 0, T: 0 };
  proposal.costItems.forEach((c) => {
    evCounts[c.evidenceStatus] += 1;
  });
  proposal.suppliers.forEach((s) => {
    evCounts[s.evidenceStatus] += 1;
  });
  if (proposal.preorderCount > 0) evCounts.T += 1;

  const chartData = [
    { name: "Market (/20)", score: health.dimensions.marketDemand, color: "#6366f1" },
    { name: "Finance (/25)", score: health.dimensions.financialViability, color: "#10b981" },
    { name: "Evidence (/20)", score: health.dimensions.evidenceQuality, color: "#8b5cf6" },
    { name: "Marketing (/15)", score: health.dimensions.marketingAlignment, color: "#f59e0b" },
    { name: "Ops & Risk (/20)", score: health.dimensions.operationsAndRisk, color: "#0ea5e9" },
  ];

  return (
    <div className="space-y-6">
      {/* Executive KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-xs font-medium text-slate-500">Tổng vốn đầu tư lô (Batch Cash)</div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1">
            {fmtVnd(fin.costSummary.totalProductionCost)}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            Giá vốn/sp: <strong className="text-slate-700">{fmtVnd(fin.productionCostPerUnit)}</strong>
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-xs font-medium text-slate-500">Lợi nhuận ròng (Realistic)</div>
          <div
            className={`text-2xl font-extrabold mt-1 ${
              fin.expectedNetProceeds >= 0 ? "text-emerald-600" : "text-rose-600"
            }`}
          >
            {fmtVnd(fin.expectedNetProceeds)}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            ROI: <strong>{fin.roiOnCapitalOutlayPercent?.toFixed(1) ?? "N/A"}%</strong> · Gross Margin:{" "}
            <strong>{fin.grossMarginPercent?.toFixed(1) ?? "N/A"}%</strong>
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-xs font-medium text-slate-500">Cash Break-Even</div>
          <div className="text-2xl font-extrabold text-indigo-700 mt-1">
            {fin.cashBreakEvenQty ?? "N/A"}{" "}
            <span className="text-sm font-semibold text-slate-500">/ {fin.plannedQty} sp</span>
          </div>
          <div className="text-xs text-slate-500 mt-1">
            Operating BEP: <strong>{fin.operatingBreakEvenQty ?? "N/A"} sp</strong>
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-xs font-medium text-slate-500">Marketing Sales Gap</div>
          <div
            className={`text-2xl font-extrabold mt-1 ${
              funnel.isFunnelSufficient ? "text-emerald-600" : "text-rose-600"
            }`}
          >
            {funnel.salesGap >= 0 ? `+${funnel.salesGap}` : funnel.salesGap} đơn
          </div>
          <div className="text-xs text-slate-500 mt-1">
            Phễu: <strong>{funnel.expectedOrders}</strong> vs Mục tiêu: <strong>{fin.expectedSalesQty}</strong>
          </div>
        </div>
      </div>

      {/* Health Check + Breakdown Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Proposal Health Check (BOD Pre-Flight Audit)
              </h2>
              <p className="text-xs text-slate-500">
                Tự động kiểm tra chéo REQ, Golden Rule TBD, WTP, Công suất và Contingency Plan
              </p>
            </div>
            <span
              className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                health.grade === "Ready for BOD"
                  ? "bg-emerald-100 text-emerald-800"
                  : health.grade === "Needs Revision"
                  ? "bg-amber-100 text-amber-800"
                  : "bg-rose-100 text-rose-800"
              }`}
            >
              {health.totalScore}/100 · {health.grade}
            </span>
          </div>

          <div className="space-y-2">
            {health.issues.map((issue) => (
              <div
                key={issue.code}
                className={`flex items-center justify-between gap-3 p-3 rounded-xl border text-xs ${
                  issue.severity === "blocker"
                    ? "bg-rose-50 border-rose-200 text-rose-800"
                    : issue.severity === "warning"
                    ? "bg-amber-50 border-amber-200 text-amber-800"
                    : "bg-emerald-50 border-emerald-200 text-emerald-800"
                }`}
              >
                <div className="flex items-start gap-2">
                  <span className="font-bold uppercase shrink-0 px-1.5 py-0.5 rounded bg-white/80">
                    {issue.severity}
                  </span>
                  <span>
                    <strong className="mr-1">[{issue.section}]</strong>
                    {issue.message}
                  </span>
                </div>
                {issue.severity !== "pass" && (
                  <button
                    onClick={() => setActiveTab(issue.targetTab)}
                    className="shrink-0 inline-flex items-center gap-1 font-semibold underline hover:opacity-80"
                  >
                    Sửa <ArrowRight className="w-3 h-3" />
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-100 text-center">
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[11px] font-bold text-slate-500">A · Assumption</div>
              <div className="text-lg font-extrabold text-slate-800">{evCounts.A}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-200">
              <div className="text-[11px] font-bold text-blue-600">R · Researched</div>
              <div className="text-lg font-extrabold text-blue-900">{evCounts.R}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200">
              <div className="text-[11px] font-bold text-emerald-600">V · Verified</div>
              <div className="text-lg font-extrabold text-emerald-900">{evCounts.V}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-violet-50 border border-violet-200">
              <div className="text-[11px] font-bold text-violet-600">T · Tested</div>
              <div className="text-lg font-extrabold text-violet-900">{evCounts.T}</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">BOD Feasibility Breakdown</h2>
            <p className="text-xs text-slate-500">
              Opportunity Score sơ bộ: <strong className="text-indigo-700">{oppScore}/100</strong>
            </p>
          </div>
          <div className="h-60 w-full mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" margin={{ left: 10, right: 16 }}>
                <XAxis type="number" domain={[0, 25]} tick={{ fontSize: 11 }} />
                <YAxis type="category" dataKey="name" width={95} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="score" radius={[0, 6, 6, 0]}>
                  {chartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Section 01 Executive Snapshot */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900">
          Section 01 · Executive Snapshot &amp; Product Identity [REQ]
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <label className="block">
            <span className="text-xs font-semibold text-slate-600">Product ID</span>
            <input
              value={proposal.productCode}
              onChange={(e) => update({ productCode: e.target.value })}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </label>
          <label className="block md:col-span-2">
            <span className="text-xs font-semibold text-slate-600">Product Name [REQ]</span>
            <input
              value={proposal.productName}
              onChange={(e) => update({ productName: e.target.value })}
              placeholder="Nhập tên sản phẩm chính thức..."
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-slate-600">Primary Proposer [REQ]</span>
            <input
              value={proposal.primaryProposer}
              onChange={(e) => update({ primaryProposer: e.target.value })}
              placeholder="Họ tên &amp; Vai trò"
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-slate-600">Development Stage [REQ]</span>
            <select
              value={proposal.stage}
              onChange={(e) => update({ stage: e.target.value as DevelopmentStage })}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
            >
              {(["Idea", "Research", "Prototype", "Tested"] as const).map((v) => (
                <option key={v} value={v}>{v}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-slate-600">Production Mode [REQ]</span>
            <select
              value={proposal.productionMode}
              onChange={(e) => update({ productionMode: e.target.value as ProductionMode })}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
            >
              {(["DIY", "Outsourced", "Hybrid"] as const).map((v) => (
                <option key={v} value={v}>{v}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-slate-600">Product Category [REQ]</span>
            <select
              value={proposal.category}
              onChange={(e) => update({ category: e.target.value as ProductCategory })}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
            >
              {(["Stationery", "Accessories", "Handmade", "Fashion", "Food", "Digital/Service", "Other"] as const).map((v) => (
                <option key={v} value={v}>{v}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-slate-600">Target Launch Window</span>
            <input
              value={proposal.targetLaunchWindow}
              onChange={(e) => update({ targetLaunchWindow: e.target.value })}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-slate-600">Final Recommendation [REQ]</span>
            <select
              value={proposal.finalRecommendation}
              onChange={(e) => update({ finalRecommendation: e.target.value as Recommendation })}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-semibold"
            >
              <option value="Approve">Approve for Execution</option>
              <option value="Research Further">Research Further</option>
              <option value="Revise">Revise Before Approval</option>
            </select>
          </label>
          <label className="block md:col-span-3">
            <span className="text-xs font-semibold text-slate-600">Why should TSC approve this product? [REQ]</span>
            <textarea
              rows={2}
              value={proposal.whyApprove}
              onChange={(e) => update({ whyApprove: e.target.value })}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </label>
        </div>
      </div>
    </div>
  );
}
