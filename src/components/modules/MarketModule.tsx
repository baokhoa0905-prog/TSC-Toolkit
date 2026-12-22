"use client";

import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ScatterChart,
  Scatter,
  ZAxis,
  CartesianGrid,
} from "recharts";
import { Plus, Trash2 } from "lucide-react";
import { useProposalStore } from "@/store/useProposalStore";
import { calculateCagr, calculateMarketSizing } from "@/lib/calculations";
import { fmtVnd } from "@/lib/utils/format";

export function MarketModule() {
  const proposal = useProposalStore((s) => s.getActiveProposal());
  const update = useProposalStore((s) => s.updateActiveProposal);

  const [cagrStart, setCagrStart] = useState(100);
  const [cagrEnd, setCagrEnd] = useState(165);
  const [cagrYears, setCagrYears] = useState(3);

  const mkt = calculateMarketSizing(
    proposal.potentialCustomers,
    proposal.arpcVnd,
    proposal.samSharePercent,
    proposal.somCapturePercent,
    proposal.sellingPriceVnd
  );
  const cagr = calculateCagr(cagrStart, cagrEnd, cagrYears);

  const mktChartData = [
    { name: "TAM", value: mkt.tam, color: "#4f46e5" },
    { name: "SAM", value: mkt.sam, color: "#3b82f6" },
    { name: "SOM", value: mkt.som, color: "#10b981" },
  ];

  const scatterData = [
    ...proposal.competitors.map((c) => ({
      name: c.name,
      x: c.priceVnd,
      y: c.perceivedQuality,
      z: 100,
    })),
    {
      name: `${proposal.productName || "Sản phẩm TSC"} (You)`,
      x: proposal.sellingPriceVnd,
      y: 9,
      z: 180,
    },
  ];

  const addCompetitor = () => {
    update({
      competitors: [
        ...proposal.competitors,
        {
          id: `cp-${Date.now()}`,
          name: "Đối thủ mới",
          priceVnd: 80000,
          perceivedQuality: 6,
          channel: "Online / Booth",
          strengths: "Giá cạnh tranh",
          marketGap: "Thiếu thiết kế bản sắc TSC",
        },
      ],
    });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900">
            TAM · SAM · SOM Calculator (Section 03)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <label className="block">
              <span className="font-semibold text-slate-600">Potential Customers (người)</span>
              <input
                type="number"
                value={proposal.potentialCustomers}
                onChange={(e) => update({ potentialCustomers: Number(e.target.value) || 0 })}
                className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </label>
            <label className="block">
              <span className="font-semibold text-slate-600">ARPC — Doanh thu/khách (₫)</span>
              <input
                type="number"
                value={proposal.arpcVnd}
                onChange={(e) => update({ arpcVnd: Number(e.target.value) || 0 })}
                className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </label>
            <label className="block">
              <span className="font-semibold text-slate-600">SAM Reachable Share (%)</span>
              <input
                type="number"
                min={0}
                max={100}
                value={proposal.samSharePercent}
                onChange={(e) => update({ samSharePercent: Number(e.target.value) || 0 })}
                className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </label>
            <label className="block">
              <span className="font-semibold text-slate-600">SOM Realistic Capture (%)</span>
              <input
                type="number"
                min={0}
                max={100}
                value={proposal.somCapturePercent}
                onChange={(e) => update({ somCapturePercent: Number(e.target.value) || 0 })}
                className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </label>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-3 rounded-xl bg-indigo-50">
              <div className="text-[11px] font-bold text-indigo-600">TAM</div>
              <div className="text-sm font-extrabold text-indigo-900 mt-0.5">{fmtVnd(mkt.tam)}</div>
            </div>
            <div className="p-3 rounded-xl bg-blue-50">
              <div className="text-[11px] font-bold text-blue-600">SAM</div>
              <div className="text-sm font-extrabold text-blue-900 mt-0.5">{fmtVnd(mkt.sam)}</div>
            </div>
            <div className="p-3 rounded-xl bg-emerald-50">
              <div className="text-[11px] font-bold text-emerald-600">SOM</div>
              <div className="text-sm font-extrabold text-emerald-900 mt-0.5">{fmtVnd(mkt.som)}</div>
            </div>
          </div>
          <p className="text-xs text-slate-500">
            Trần SOM quy đổi theo giá bán ({fmtVnd(proposal.sellingPriceVnd)}):{" "}
            <strong className="text-slate-800">{mkt.impliedSomUnits ?? "N/A"} sản phẩm</strong>.
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Biểu đồ TAM / SAM / SOM</h2>
            <div className="text-xs text-slate-500">
              CAGR nhanh:{" "}
              <strong className="text-indigo-700">
                {cagr !== null ? `${cagr.toFixed(1)}%/năm` : "N/A"}
              </strong>
            </div>
          </div>
          <div className="h-56 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mktChartData}>
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v) => fmtVnd(Number(v))} />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {mktChartData.map((d) => (
                    <Cell key={d.name} fill={d.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-[11px]">
            <label>
              Start
              <input
                type="number"
                value={cagrStart}
                onChange={(e) => setCagrStart(Number(e.target.value) || 0)}
                className="w-full border rounded px-2 py-1 mt-0.5"
              />
            </label>
            <label>
              End
              <input
                type="number"
                value={cagrEnd}
                onChange={(e) => setCagrEnd(Number(e.target.value) || 0)}
                className="w-full border rounded px-2 py-1 mt-0.5"
              />
            </label>
            <label>
              Số năm (n)
              <input
                type="number"
                value={cagrYears}
                onChange={(e) => setCagrYears(Number(e.target.value) || 1)}
                className="w-full border rounded px-2 py-1 mt-0.5"
              />
            </label>
          </div>
        </div>
      </div>

      {/* Competitor Matrix + Positioning Map */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Competitor Benchmark Matrix</h2>
            <button
              onClick={addCompetitor}
              className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
            >
              <Plus className="w-3.5 h-3.5" /> Thêm đối thủ
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="p-2 text-left">Đối thủ</th>
                  <th className="p-2 text-right">Giá (₫)</th>
                  <th className="p-2 text-center">Chất lượng (1-10)</th>
                  <th className="p-2 text-left">Khoảng trống (Market Gap)</th>
                  <th className="p-2"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {proposal.competitors.map((c, idx) => (
                  <tr key={c.id}>
                    <td className="p-2">
                      <input
                        value={c.name}
                        onChange={(e) => {
                          const next = [...proposal.competitors];
                          next[idx] = { ...c, name: e.target.value };
                          update({ competitors: next });
                        }}
                        className="w-full border rounded px-2 py-1"
                      />
                    </td>
                    <td className="p-2 text-right">
                      <input
                        type="number"
                        value={c.priceVnd}
                        onChange={(e) => {
                          const next = [...proposal.competitors];
                          next[idx] = { ...c, priceVnd: Number(e.target.value) || 0 };
                          update({ competitors: next });
                        }}
                        className="w-24 text-right border rounded px-2 py-1"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="number"
                        min={1}
                        max={10}
                        value={c.perceivedQuality}
                        onChange={(e) => {
                          const next = [...proposal.competitors];
                          next[idx] = { ...c, perceivedQuality: Number(e.target.value) || 1 };
                          update({ competitors: next });
                        }}
                        className="w-14 text-center border rounded py-1"
                      />
                    </td>
                    <td className="p-2">
                      <input
                        value={c.marketGap}
                        onChange={(e) => {
                          const next = [...proposal.competitors];
                          next[idx] = { ...c, marketGap: e.target.value };
                          update({ competitors: next });
                        }}
                        className="w-full border rounded px-2 py-1"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <button
                        onClick={() =>
                          update({
                            competitors: proposal.competitors.filter((x) => x.id !== c.id),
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

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <h2 className="text-base font-bold text-slate-900">Bản đồ định vị (Price vs. Quality)</h2>
          <p className="text-xs text-slate-500 mb-2">Trục X: Giá (VND) · Trục Y: Chất lượng cảm nhận</p>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 10, right: 10, bottom: 10, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" dataKey="x" name="Giá" tick={{ fontSize: 10 }} />
                <YAxis type="number" dataKey="y" name="Chất lượng" domain={[0, 10]} tick={{ fontSize: 10 }} />
                <ZAxis type="number" dataKey="z" range={[60, 160]} />
                <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                <Scatter name="Đối thủ & TSC" data={scatterData} fill="#4f46e5" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
