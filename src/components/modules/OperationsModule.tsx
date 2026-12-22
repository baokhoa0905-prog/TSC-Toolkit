"use client";

import { Plus, Trash2 } from "lucide-react";
import { useProposalStore } from "@/store/useProposalStore";
import { auditRisks } from "@/lib/calculations";
import type { MilestoneItem, RiskItem } from "@/types/proposal";

export function OperationsModule() {
  const proposal = useProposalStore((s) => s.getActiveProposal());
  const update = useProposalStore((s) => s.updateActiveProposal);
  const riskAudit = auditRisks(proposal.risks);

  return (
    <div className="space-y-6">
      {/* Milestones + RACI */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              6.2 Project Milestones Timeline &amp; RACI Matrix
            </h2>
            <p className="text-xs text-slate-500">
              R = Responsible · A = Accountable · C = Consulted · I = Informed
            </p>
          </div>
          <label className="text-xs flex items-center gap-2">
            <span className="font-semibold text-slate-600">Tổng giờ công dự án:</span>
            <input
              type="number"
              value={proposal.operations.totalWorkingHours}
              onChange={(e) =>
                update({
                  operations: {
                    ...proposal.operations,
                    totalWorkingHours: Number(e.target.value) || 0,
                  },
                })
              }
              className="w-20 px-2 py-1 border rounded-lg text-right font-bold"
            />
            <span>giờ</span>
          </label>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="p-2 text-left">Giai đoạn</th>
                <th className="p-2 text-left">Tangible Deliverable</th>
                <th className="p-2 text-left">PIC</th>
                <th className="p-2 text-center">RACI</th>
                <th className="p-2 text-center">Deadline</th>
                <th className="p-2 text-center">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {proposal.milestones.map((m, idx) => (
                <tr key={m.id}>
                  <td className="p-2 font-semibold text-slate-900">{m.phase}</td>
                  <td className="p-2 text-slate-600">{m.deliverable}</td>
                  <td className="p-2">
                    <input
                      value={m.pic}
                      onChange={(e) => {
                        const next = [...proposal.milestones];
                        next[idx] = { ...m, pic: e.target.value };
                        update({ milestones: next });
                      }}
                      className="w-28 border rounded px-2 py-1"
                    />
                  </td>
                  <td className="p-2 text-center">
                    <select
                      value={m.raciRole}
                      onChange={(e) => {
                        const next = [...proposal.milestones];
                        next[idx] = { ...m, raciRole: e.target.value as MilestoneItem["raciRole"] };
                        update({ milestones: next });
                      }}
                      className="border rounded px-1.5 py-1 font-bold bg-white"
                    >
                      {(["R", "A", "C", "I"] as const).map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                  </td>
                  <td className="p-2 text-center">
                    <input
                      value={m.deadline}
                      onChange={(e) => {
                        const next = [...proposal.milestones];
                        next[idx] = { ...m, deadline: e.target.value };
                        update({ milestones: next });
                      }}
                      className="w-24 text-center border rounded px-1.5 py-1"
                    />
                  </td>
                  <td className="p-2 text-center">
                    <select
                      value={m.status}
                      onChange={(e) => {
                        const next = [...proposal.milestones];
                        next[idx] = { ...m, status: e.target.value as MilestoneItem["status"] };
                        update({ milestones: next });
                      }}
                      className="border rounded px-2 py-1 font-semibold bg-white"
                    >
                      {(["To Do", "In Progress", "Blocked", "Done"] as const).map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Section 07 Risk Register */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Section 07 · Risk Register &amp; Contingency Plan [REQ]
            </h2>
            <p className="text-xs text-slate-500">
              Score = P × I · 1–6 Low · 8–12 Moderate · 15–25 High (Bắt buộc có Contingency Plan) · Điểm TB:{" "}
              <strong>{riskAudit.averageScore}</strong>
            </p>
          </div>
          <button
            onClick={() =>
              update({
                risks: [
                  ...proposal.risks,
                  {
                    id: `rk-${Date.now()}`,
                    title: "Rủi ro vận hành mới",
                    category: "Operational",
                    probability: 3,
                    impact: 3,
                    prevention: "",
                    contingencyPlan: "",
                    owner: "PIC",
                  },
                ],
              })
            }
            className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
          >
            <Plus className="w-3.5 h-3.5" /> Thêm rủi ro
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="p-2 text-left">Rủi ro</th>
                <th className="p-2 text-center">P (1-5)</th>
                <th className="p-2 text-center">I (1-5)</th>
                <th className="p-2 text-center">Score</th>
                <th className="p-2 text-left">Contingency Plan</th>
                <th className="p-2"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {riskAudit.scored.map((r, idx) => (
                <tr key={r.id}>
                  <td className="p-2">
                    <input
                      value={r.title}
                      onChange={(e) => {
                        const next: RiskItem[] = [...proposal.risks];
                        next[idx] = { ...proposal.risks[idx], title: e.target.value };
                        update({ risks: next });
                      }}
                      className="w-full min-w-[180px] border rounded px-2 py-1"
                    />
                  </td>
                  <td className="p-2 text-center">
                    <input
                      type="number"
                      min={1}
                      max={5}
                      value={r.probability}
                      onChange={(e) => {
                        const next = [...proposal.risks];
                        next[idx] = {
                          ...proposal.risks[idx],
                          probability: Math.min(5, Math.max(1, Number(e.target.value) || 1)),
                        };
                        update({ risks: next });
                      }}
                      className="w-12 text-center border rounded py-1"
                    />
                  </td>
                  <td className="p-2 text-center">
                    <input
                      type="number"
                      min={1}
                      max={5}
                      value={r.impact}
                      onChange={(e) => {
                        const next = [...proposal.risks];
                        next[idx] = {
                          ...proposal.risks[idx],
                          impact: Math.min(5, Math.max(1, Number(e.target.value) || 1)),
                        };
                        update({ risks: next });
                      }}
                      className="w-12 text-center border rounded py-1"
                    />
                  </td>
                  <td className="p-2 text-center">
                    <span
                      className={`px-2 py-0.5 rounded-full font-extrabold ${
                        r.level === "High"
                          ? "bg-rose-100 text-rose-800"
                          : r.level === "Moderate"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-emerald-100 text-emerald-800"
                      }`}
                    >
                      {r.score} · {r.level}
                    </span>
                  </td>
                  <td className="p-2">
                    <input
                      value={r.contingencyPlan}
                      onChange={(e) => {
                        const next = [...proposal.risks];
                        next[idx] = { ...proposal.risks[idx], contingencyPlan: e.target.value };
                        update({ risks: next });
                      }}
                      placeholder="Bắt buộc nếu Score >= 15..."
                      className={`w-full min-w-[200px] border rounded px-2 py-1 ${
                        r.level === "High" && r.contingencyPlan.trim().length < 5
                          ? "border-rose-400 bg-rose-50"
                          : ""
                      }`}
                    />
                  </td>
                  <td className="p-2 text-center">
                    <button
                      onClick={() =>
                        update({ risks: proposal.risks.filter((x) => x.id !== r.id) })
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
  );
}
