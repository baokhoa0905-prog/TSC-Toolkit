"use client";

import { useState } from "react";
import { Plus, Trash2, RefreshCw } from "lucide-react";
import { useProposalStore } from "@/store/useProposalStore";
import { calculateBomUnitCost, calculateRiceScore } from "@/lib/calculations";
import { fmtVnd } from "@/lib/utils/format";

export function ProductModule() {
  const proposal = useProposalStore((s) => s.getActiveProposal());
  const update = useProposalStore((s) => s.updateActiveProposal);
  const [syncMsg, setSyncMsg] = useState("");

  const sortedRice = [...proposal.riceFeatures]
    .map((f) => ({ ...f, score: calculateRiceScore(f) }))
    .sort((a, b) => b.score - a.score);

  const bomSummary = calculateBomUnitCost(proposal.bom);

  const syncBomToFinance = () => {
    if (proposal.costItems.length === 0) return;
    const nextCosts = [...proposal.costItems];
    nextCosts[0] = {
      ...nextCosts[0],
      qty: proposal.plannedProductionQty,
      unitCost: bomSummary.totalUnitCost,
      isTbd: bomSummary.tbdCount > 0,
    };
    update({ costItems: nextCosts });
    setSyncMsg(`Đã đồng bộ BOM (${fmtVnd(bomSummary.totalUnitCost)}/sp) sang Financial Lab!`);
    setTimeout(() => setSyncMsg(""), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Section 02 Concept & IP */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900">
            Section 02 · Product Concept, Value Proposition &amp; IP Compliance [REQ]
          </h2>
          <label
            className={`inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg border cursor-pointer ${
              proposal.ipCompliant
                ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                : "bg-rose-50 border-rose-200 text-rose-800"
            }`}
          >
            <input
              type="checkbox"
              checked={proposal.ipCompliant}
              onChange={(e) => update({ ipCompliant: e.target.checked })}
              className="accent-emerald-600"
            />
            <span>Xác nhận 100% Bản quyền &amp; IP hợp lệ</span>
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <label className="block">
            <span className="font-semibold text-slate-600">Technical Specifications [REQ]</span>
            <textarea
              rows={2}
              value={proposal.technicalSpecs}
              onChange={(e) => update({ technicalSpecs: e.target.value })}
              className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </label>
          <label className="block">
            <span className="font-semibold text-slate-600">USP &amp; Competitive Advantage [REQ]</span>
            <textarea
              rows={2}
              value={proposal.usp}
              onChange={(e) => update({ usp: e.target.value })}
              className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </label>
          <label className="block">
            <span className="font-semibold text-slate-600">Value Map · Pain Relievers</span>
            <input
              value={proposal.painRelievers}
              onChange={(e) => update({ painRelievers: e.target.value })}
              className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </label>
          <label className="block">
            <span className="font-semibold text-slate-600">Value Map · Gain Creators</span>
            <input
              value={proposal.gainCreators}
              onChange={(e) => update({ gainCreators: e.target.value })}
              className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </label>
        </div>
      </div>

      {/* RICE + BOM */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">RICE Feature Prioritization</h2>
              <p className="text-xs text-slate-500">RICE = (Reach × Impact × Confidence%) ÷ Effort</p>
            </div>
            <button
              onClick={() =>
                update({
                  riceFeatures: [
                    ...proposal.riceFeatures,
                    {
                      id: `r-${Date.now()}`,
                      name: "Tính năng mới",
                      reach: 100,
                      impact: 2,
                      confidence: 80,
                      effort: 2,
                    },
                  ],
                })
              }
              className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
            >
              <Plus className="w-3.5 h-3.5" /> Thêm
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="p-2 text-left">Tính năng</th>
                  <th className="p-2 text-center">Reach</th>
                  <th className="p-2 text-center">Impact</th>
                  <th className="p-2 text-center">Conf%</th>
                  <th className="p-2 text-center">Effort</th>
                  <th className="p-2 text-right">RICE</th>
                  <th className="p-2"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sortedRice.map((f) => (
                  <tr key={f.id}>
                    <td className="p-2">
                      <input
                        value={f.name}
                        onChange={(e) =>
                          update({
                            riceFeatures: proposal.riceFeatures.map((x) =>
                              x.id === f.id ? { ...x, name: e.target.value } : x
                            ),
                          })
                        }
                        className="w-full min-w-[120px] border rounded px-1.5 py-1"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="number"
                        value={f.reach}
                        onChange={(e) =>
                          update({
                            riceFeatures: proposal.riceFeatures.map((x) =>
                              x.id === f.id ? { ...x, reach: Number(e.target.value) || 0 } : x
                            ),
                          })
                        }
                        className="w-14 text-center border rounded py-1"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <select
                        value={f.impact}
                        onChange={(e) =>
                          update({
                            riceFeatures: proposal.riceFeatures.map((x) =>
                              x.id === f.id
                                ? { ...x, impact: Number(e.target.value) as 0.25 | 0.5 | 1 | 2 | 3 }
                                : x
                            ),
                          })
                        }
                        className="border rounded py-1 bg-white"
                      >
                        {[0.25, 0.5, 1, 2, 3].map((v) => (
                          <option key={v} value={v}>{v}</option>
                        ))}
                      </select>
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="number"
                        value={f.confidence}
                        onChange={(e) =>
                          update({
                            riceFeatures: proposal.riceFeatures.map((x) =>
                              x.id === f.id ? { ...x, confidence: Number(e.target.value) || 0 } : x
                            ),
                          })
                        }
                        className="w-12 text-center border rounded py-1"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="number"
                        min={1}
                        value={f.effort}
                        onChange={(e) =>
                          update({
                            riceFeatures: proposal.riceFeatures.map((x) =>
                              x.id === f.id ? { ...x, effort: Math.max(1, Number(e.target.value) || 1) } : x
                            ),
                          })
                        }
                        className="w-12 text-center border rounded py-1"
                      />
                    </td>
                    <td className="p-2 text-right font-extrabold text-indigo-700">{f.score}</td>
                    <td className="p-2 text-center">
                      <button
                        onClick={() =>
                          update({
                            riceFeatures: proposal.riceFeatures.filter((x) => x.id !== f.id),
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
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900">Bill of Materials (BOM)</h2>
              <p className="text-xs text-slate-500">
                Tổng định mức/sp: <strong className="text-slate-900">{fmtVnd(bomSummary.totalUnitCost)}</strong>
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() =>
                  update({
                    bom: [
                      ...proposal.bom,
                      {
                        id: `b-${Date.now()}`,
                        name: "Vật tư mới",
                        category: "Accessory",
                        qtyPerUnit: 1,
                        unitCostVnd: 5000,
                        isTbd: false,
                      },
                    ],
                  })
                }
                className="text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200"
              >
                + Thêm
              </button>
              <button
                onClick={syncBomToFinance}
                className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                <RefreshCw className="w-3 h-3" /> Sync → Finance
              </button>
            </div>
          </div>
          {syncMsg && (
            <div className="p-2 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-medium">
              {syncMsg}
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="p-2 text-left">Thành phần</th>
                  <th className="p-2 text-right">SL/sp</th>
                  <th className="p-2 text-right">Đơn giá (₫)</th>
                  <th className="p-2 text-right">Thành tiền</th>
                  <th className="p-2"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {proposal.bom.map((b, idx) => (
                  <tr key={b.id}>
                    <td className="p-2">
                      <input
                        value={b.name}
                        onChange={(e) => {
                          const next = [...proposal.bom];
                          next[idx] = { ...b, name: e.target.value };
                          update({ bom: next });
                        }}
                        className="w-full border rounded px-2 py-1"
                      />
                    </td>
                    <td className="p-2 text-right">
                      <input
                        type="number"
                        value={b.qtyPerUnit}
                        onChange={(e) => {
                          const next = [...proposal.bom];
                          next[idx] = { ...b, qtyPerUnit: Number(e.target.value) || 0 };
                          update({ bom: next });
                        }}
                        className="w-14 text-right border rounded px-1.5 py-1"
                      />
                    </td>
                    <td className="p-2 text-right">
                      <input
                        type="number"
                        value={b.unitCostVnd}
                        onChange={(e) => {
                          const next = [...proposal.bom];
                          next[idx] = { ...b, unitCostVnd: Number(e.target.value) || 0 };
                          update({ bom: next });
                        }}
                        className="w-24 text-right border rounded px-1.5 py-1"
                      />
                    </td>
                    <td className="p-2 text-right font-semibold">
                      {fmtVnd(b.qtyPerUnit * b.unitCostVnd)}
                    </td>
                    <td className="p-2 text-center">
                      <button
                        onClick={() =>
                          update({ bom: proposal.bom.filter((x) => x.id !== b.id) })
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
        </div>
      </div>
    </div>
  );
}
