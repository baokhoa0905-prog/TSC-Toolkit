"use client";

import { Plus, Trash2 } from "lucide-react";
import { useProposalStore } from "@/store/useProposalStore";
import { calculateOperationsCapacity, calculateSupplierScore } from "@/lib/calculations";
import { fmtVnd } from "@/lib/utils/format";
import type { EvidenceStatus } from "@/types/proposal";

export function SourcingModule() {
  const proposal = useProposalStore((s) => s.getActiveProposal());
  const update = useProposalStore((s) => s.updateActiveProposal);
  const ops = calculateOperationsCapacity(proposal.operations, proposal.plannedProductionQty);

  const addSupplier = () => {
    update({
      suppliers: [
        ...proposal.suppliers,
        {
          id: `s-${Date.now()}`,
          name: "Xưởng gia công mới",
          role: "Backup",
          specialization: "In ấn / Gia công",
          location: "TP.HCM",
          contact: "Zalo / SĐT",
          moq: 100,
          quotedUnitPrice: 38000,
          sampleCost: 300000,
          leadTimeDays: 10,
          paymentTerms: "Cọc 50%",
          evidenceStatus: "R",
          priceScore: 4,
          qualityScore: 4,
          leadTimeScore: 4,
          moqScore: 4,
          communicationScore: 4,
        },
      ],
    });
  };

  return (
    <div className="space-y-6">
      {/* Track A: DIY Capacity */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Track A · DIY / Handmade Execution &amp; Capacity Calculator
          </h2>
          <p className="text-xs text-slate-500">
            Kiểm tra xem nhân sự và thời gian hiện có có đáp ứng nổi Planned Production Qty ({proposal.plannedProductionQty} sp) hay không
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <label className="block">
            <span className="font-semibold text-slate-600">Số nhân sự (người)</span>
            <input
              type="number"
              value={proposal.operations.workersCount}
              onChange={(e) =>
                update({
                  operations: {
                    ...proposal.operations,
                    workersCount: Number(e.target.value) || 0,
                  },
                })
              }
              className="mt-1 w-full px-3 py-2 border rounded-lg"
            />
          </label>
          <label className="block">
            <span className="font-semibold text-slate-600">Số ngày sản xuất</span>
            <input
              type="number"
              value={proposal.operations.availableDays}
              onChange={(e) =>
                update({
                  operations: {
                    ...proposal.operations,
                    availableDays: Number(e.target.value) || 0,
                  },
                })
              }
              className="mt-1 w-full px-3 py-2 border rounded-lg"
            />
          </label>
          <label className="block">
            <span className="font-semibold text-slate-600">Giờ/ngày/người</span>
            <input
              type="number"
              value={proposal.operations.hoursPerDayPerWorker}
              onChange={(e) =>
                update({
                  operations: {
                    ...proposal.operations,
                    hoursPerDayPerWorker: Number(e.target.value) || 0,
                  },
                })
              }
              className="mt-1 w-full px-3 py-2 border rounded-lg"
            />
          </label>
          <label className="block">
            <span className="font-semibold text-slate-600">Phút/sản phẩm (DIY)</span>
            <input
              type="number"
              value={proposal.operations.minutesPerUnitDiy}
              onChange={(e) =>
                update({
                  operations: {
                    ...proposal.operations,
                    minutesPerUnitDiy: Number(e.target.value) || 0,
                  },
                })
              }
              className="mt-1 w-full px-3 py-2 border rounded-lg"
            />
          </label>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-center">
          <div className="p-3 rounded-xl bg-slate-50">
            <div className="text-slate-500">Tổng Man-hours khả dụng</div>
            <div className="text-sm font-bold text-slate-900 mt-0.5">{ops.availableManHours} giờ</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50">
            <div className="text-slate-500">Công suất / ngày</div>
            <div className="text-sm font-bold text-slate-900 mt-0.5">{ops.maxDailyOutput ?? "N/A"} sp/ngày</div>
          </div>
          <div className="p-3 rounded-xl bg-indigo-50">
            <div className="text-indigo-600">Tổng công suất tối đa</div>
            <div className="text-sm font-extrabold text-indigo-900 mt-0.5">{ops.maxTotalCapacity ?? "N/A"} sp</div>
          </div>
          <div className="p-3 rounded-xl bg-emerald-50">
            <div className="text-emerald-700">Tỷ lệ sử dụng công suất</div>
            <div className="text-sm font-extrabold text-emerald-900 mt-0.5">
              {ops.utilizationPercent !== null ? `${ops.utilizationPercent}%` : "N/A"}
            </div>
          </div>
        </div>
      </div>

      {/* Track B: Supplier Weighted Scoring */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Track B · Supplier Database &amp; Weighted Scoring
            </h2>
            <p className="text-xs text-slate-500">
              Trọng số: Price 25% · Quality 30% · Lead Time 20% · MOQ 15% · Communication 10% (Luôn giữ tối thiểu 1 Backup Supplier)
            </p>
          </div>
          <button
            onClick={addSupplier}
            className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
          >
            <Plus className="w-3.5 h-3.5" /> Thêm xưởng
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="p-2 text-left">Nhà cung cấp</th>
                <th className="p-2">Vai trò</th>
                <th className="p-2 text-right">MOQ</th>
                <th className="p-2 text-right">Đơn giá (₫)</th>
                <th className="p-2 text-right">Lead (ngày)</th>
                <th className="p-2 text-center">Evidence</th>
                <th className="p-2 text-right">Score /100</th>
                <th className="p-2"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {proposal.suppliers.map((s, idx) => (
                <tr key={s.id}>
                  <td className="p-2">
                    <input
                      value={s.name}
                      onChange={(e) => {
                        const next = [...proposal.suppliers];
                        next[idx] = { ...s, name: e.target.value };
                        update({ suppliers: next });
                      }}
                      className="w-full min-w-[180px] border rounded px-2 py-1 font-medium"
                    />
                  </td>
                  <td className="p-2">
                    <select
                      value={s.role}
                      onChange={(e) => {
                        const next = [...proposal.suppliers];
                        next[idx] = { ...s, role: e.target.value as "Primary" | "Backup" };
                        update({ suppliers: next });
                      }}
                      className="border rounded px-2 py-1 bg-white"
                    >
                      <option value="Primary">Primary</option>
                      <option value="Backup">Backup</option>
                    </select>
                  </td>
                  <td className="p-2 text-right">
                    <input
                      type="number"
                      value={s.moq}
                      onChange={(e) => {
                        const next = [...proposal.suppliers];
                        next[idx] = { ...s, moq: Number(e.target.value) || 0 };
                        update({ suppliers: next });
                      }}
                      className="w-16 text-right border rounded px-1.5 py-1"
                    />
                  </td>
                  <td className="p-2 text-right">
                    <input
                      type="number"
                      value={s.quotedUnitPrice}
                      onChange={(e) => {
                        const next = [...proposal.suppliers];
                        next[idx] = { ...s, quotedUnitPrice: Number(e.target.value) || 0 };
                        update({ suppliers: next });
                      }}
                      className="w-24 text-right border rounded px-1.5 py-1"
                    />
                  </td>
                  <td className="p-2 text-right">
                    <input
                      type="number"
                      value={s.leadTimeDays}
                      onChange={(e) => {
                        const next = [...proposal.suppliers];
                        next[idx] = { ...s, leadTimeDays: Number(e.target.value) || 0 };
                        update({ suppliers: next });
                      }}
                      className="w-14 text-right border rounded px-1.5 py-1"
                    />
                  </td>
                  <td className="p-2 text-center">
                    <select
                      value={s.evidenceStatus}
                      onChange={(e) => {
                        const next = [...proposal.suppliers];
                        next[idx] = { ...s, evidenceStatus: e.target.value as EvidenceStatus };
                        update({ suppliers: next });
                      }}
                      className="border rounded px-1.5 py-1 font-bold bg-white"
                    >
                      {(["A", "R", "V", "T"] as const).map((ev) => (
                        <option key={ev} value={ev}>{ev}</option>
                      ))}
                    </select>
                  </td>
                  <td className="p-2 text-right font-extrabold text-indigo-700">
                    {calculateSupplierScore(s)}/100
                  </td>
                  <td className="p-2 text-center">
                    <button
                      onClick={() =>
                        update({
                          suppliers: proposal.suppliers.filter((x) => x.id !== s.id),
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
        <div className="text-xs text-slate-500">
          Ghi chú: Tổng mẫu thử hiện tại:{" "}
          <strong>
            {fmtVnd(proposal.suppliers.reduce((s, x) => s + x.sampleCost, 0))}
          </strong>
        </div>
      </div>
    </div>
  );
}
