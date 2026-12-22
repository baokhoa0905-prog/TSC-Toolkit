"use client";

import { Download, FileSpreadsheet, Printer, Upload } from "lucide-react";
import { useProposalStore } from "@/store/useProposalStore";
import {
  calculateFinancialMetrics,
  calculateMarketSizing,
  calculateMarketingFunnel,
  calculateThreeScenarios,
  evaluateProposalHealth,
} from "@/lib/calculations";
import { exportCostItemsToCsv, exportProposalToMarkdown } from "@/lib/export/exporters";
import { downloadTextFile, fmtVnd } from "@/lib/utils/format";
import type { ProductProposal } from "@/types/proposal";

export function ProposalModule() {
  const proposals = useProposalStore((s) => s.proposals);
  const proposal = useProposalStore((s) => s.getActiveProposal());
  const importProposalJson = useProposalStore((s) => s.importProposalJson);

  const fin = calculateFinancialMetrics({
    costItems: proposal.costItems,
    contingencyPercent: proposal.contingencyPercent,
    plannedProductionQty: proposal.plannedProductionQty,
    expectedSalesQty: proposal.expectedSalesQty,
    sellingPriceVnd: proposal.sellingPriceVnd,
    totalWorkingHours: proposal.operations.totalWorkingHours,
  });
  const mkt = calculateMarketSizing(
    proposal.potentialCustomers,
    proposal.arpcVnd,
    proposal.samSharePercent,
    proposal.somCapturePercent,
    proposal.sellingPriceVnd
  );
  const funnel = calculateMarketingFunnel(
    proposal.marketing,
    proposal.expectedSalesQty,
    proposal.sellingPriceVnd,
    fin.variableCostPerUnit
  );
  const scenarios = calculateThreeScenarios(fin);
  const health = evaluateProposalHealth(proposal);

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "")) as ProductProposal;
        if (parsed && parsed.productCode && Array.isArray(parsed.costItems)) {
          importProposalJson(parsed);
        }
      } catch {
        // Invalid JSON ignored safely
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      {/* Export Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Proposal Builder &amp; BOD Comparison Portal
          </h2>
          <p className="text-xs text-slate-500">
            Tự động tổng hợp dữ liệu từ toàn bộ 9 phân hệ thành Product Proposal &amp; Feasibility Brief chuẩn TSC
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <label className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 cursor-pointer">
            <Upload className="w-3.5 h-3.5" /> Import JSON
            <input type="file" accept=".json" onChange={handleImportJson} className="hidden" />
          </label>
          <button
            onClick={() =>
              downloadTextFile(
                `${proposal.productCode || "proposal"}.json`,
                JSON.stringify(proposal, null, 2),
                "application/json"
              )
            }
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-white border border-slate-300 hover:bg-slate-50"
          >
            <Download className="w-3.5 h-3.5" /> Lưu JSON
          </button>
          <button
            onClick={() =>
              downloadTextFile(
                `${proposal.productCode || "costs"}.csv`,
                exportCostItemsToCsv(proposal),
                "text/csv;charset=utf-8"
              )
            }
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" /> Xuất CSV chi phí
          </button>
          <button
            onClick={() =>
              downloadTextFile(
                `${proposal.productCode || "TSC-Proposal"}.md`,
                exportProposalToMarkdown(proposal),
                "text/markdown;charset=utf-8"
              )
            }
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
          >
            <Download className="w-3.5 h-3.5" /> Tải Markdown (.md)
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800"
          >
            <Printer className="w-3.5 h-3.5" /> In / Lưu PDF
          </button>
        </div>
      </div>

      {/* Printable Proposal Brief */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
        <div className="border-b-2 border-indigo-900 pb-4 flex flex-wrap justify-between items-end gap-2">
          <div>
            <div className="text-[11px] font-bold tracking-widest uppercase text-indigo-700">
              THE STUDENT COUNCIL (TSC) · EVENT DEPARTMENT — PRODUCT DEVELOPMENT (2026–2027)
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 mt-1">
              PRODUCT PROPOSAL &amp; FEASIBILITY BRIEF
            </h3>
            <div className="text-xs text-slate-600 mt-1">
              {proposal.productCode} · <strong>{proposal.productName || "(Chưa đặt tên)"}</strong> · Proposer:{" "}
              {proposal.primaryProposer || "TBD"}
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs font-bold text-indigo-700">
              BOD Feasibility Score: {health.totalScore}/100
            </div>
            <div className="text-xs text-slate-500">
              {health.grade} · Stage: {proposal.stage} · {proposal.productionMode}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
          <div className="p-3 rounded-lg bg-slate-50 border">
            <div className="text-slate-500">Planned Qty</div>
            <div className="font-bold text-sm">{fin.plannedQty} sp</div>
          </div>
          <div className="p-3 rounded-lg bg-slate-50 border">
            <div className="text-slate-500">Selling Price</div>
            <div className="font-bold text-sm">{fmtVnd(fin.sellingPrice)}</div>
          </div>
          <div className="p-3 rounded-lg bg-slate-50 border">
            <div className="text-slate-500">Unit Cost</div>
            <div className="font-bold text-sm">{fmtVnd(fin.productionCostPerUnit)}</div>
          </div>
          <div className="p-3 rounded-lg bg-slate-50 border">
            <div className="text-slate-500">Cash BEP</div>
            <div className="font-bold text-sm">{fin.cashBreakEvenQty ?? "N/A"} sp</div>
          </div>
          <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200">
            <div className="text-emerald-700">Net Proceeds</div>
            <div className="font-extrabold text-sm text-emerald-900">
              {fmtVnd(fin.expectedNetProceeds)}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="space-y-1.5">
            <h4 className="font-bold text-slate-900 uppercase tracking-wide">
              Section 02–03 · Concept &amp; Market
            </h4>
            <p>
              <strong>USP:</strong> {proposal.usp}
            </p>
            <p>
              <strong>Specs:</strong> {proposal.technicalSpecs}
            </p>
            <p>
              <strong>TAM / SAM / SOM:</strong> {fmtVnd(mkt.tam)} / {fmtVnd(mkt.sam)} /{" "}
              {fmtVnd(mkt.som)}
            </p>
            <p>
              <strong>WTP Validation:</strong> {fmtVnd(proposal.validatedWtpMin)} –{" "}
              {fmtVnd(proposal.validatedWtpMax)} (n={proposal.surveySampleSize}, Intent=
              {proposal.positiveIntentPercent}%, Pre-order={proposal.preorderCount})
            </p>
          </div>
          <div className="space-y-1.5">
            <h4 className="font-bold text-slate-900 uppercase tracking-wide">
              Section 05–06 · 3-Scenario &amp; Funnel
            </h4>
            {scenarios.map((s) => (
              <p key={s.label}>
                <strong>{s.label}:</strong> Bán {s.expectedSalesQty} sp → Net{" "}
                <span
                  className={`font-bold ${
                    s.netProceeds >= 0 ? "text-emerald-700" : "text-rose-700"
                  }`}
                >
                  {fmtVnd(s.netProceeds)}
                </span>{" "}
                (ROI {s.roiPercent?.toFixed(1) ?? "N/A"}%)
              </p>
            ))}
            <p>
              <strong>Marketing Funnel:</strong> Reach{" "}
              {proposal.marketing.expectedReach.toLocaleString("vi-VN")} ×{" "}
              {proposal.marketing.estimatedCrPercent}% = {funnel.expectedOrders} đơn (Sales Gap:{" "}
              {funnel.salesGap >= 0 ? `+${funnel.salesGap}` : funnel.salesGap})
            </p>
          </div>
        </div>
      </div>

      {/* BOD Multi-Proposal Comparison */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3 no-print">
        <h3 className="text-base font-bold text-slate-900">
          BOD Side-by-Side Comparison ({proposals.length} sản phẩm trong Workspace)
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="p-2.5 text-left">Mã &amp; Tên sản phẩm</th>
                <th className="p-2.5 text-right">Tổng vốn</th>
                <th className="p-2.5 text-right">Giá bán</th>
                <th className="p-2.5 text-right">Cash BEP</th>
                <th className="p-2.5 text-right">Net Proceeds (80%)</th>
                <th className="p-2.5 text-right">BOD Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {proposals.map((item) => {
                const f = calculateFinancialMetrics({
                  costItems: item.costItems,
                  contingencyPercent: item.contingencyPercent,
                  plannedProductionQty: item.plannedProductionQty,
                  expectedSalesQty: item.expectedSalesQty,
                  sellingPriceVnd: item.sellingPriceVnd,
                  totalWorkingHours: item.operations.totalWorkingHours,
                });
                const h = evaluateProposalHealth(item);
                const isCurrent = item.id === proposal.id;
                return (
                  <tr key={item.id} className={isCurrent ? "bg-indigo-50/60" : ""}>
                    <td className="p-2.5 font-semibold text-slate-900">
                      {item.productCode} — {item.productName || "(Chưa đặt tên)"}
                    </td>
                    <td className="p-2.5 text-right">{fmtVnd(f.costSummary.totalProductionCost)}</td>
                    <td className="p-2.5 text-right">{fmtVnd(f.sellingPrice)}</td>
                    <td className="p-2.5 text-right">{f.cashBreakEvenQty ?? "N/A"} sp</td>
                    <td
                      className={`p-2.5 text-right font-bold ${
                        f.expectedNetProceeds >= 0 ? "text-emerald-700" : "text-rose-700"
                      }`}
                    >
                      {fmtVnd(f.expectedNetProceeds)}
                    </td>
                    <td className="p-2.5 text-right font-extrabold text-indigo-700">
                      {h.totalScore}/100
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
