"use client";

import { useState } from "react";
import { Upload } from "lucide-react";
import { useProposalStore } from "@/store/useProposalStore";
import { fmtVnd } from "@/lib/utils/format";

export function CustomerModule() {
  const proposal = useProposalStore((s) => s.getActiveProposal());
  const update = useProposalStore((s) => s.updateActiveProposal);
  const [csvText, setCsvText] = useState("");
  const [csvNotice, setCsvNotice] = useState("");

  const parseCsv = (raw: string) => {
    const lines = raw.trim().split(/\r?\n/).slice(1).filter(Boolean);
    if (!lines.length) {
      setCsvNotice("Không tìm thấy dữ liệu hợp lệ (cần dòng tiêu đề + ít nhất 1 dòng).");
      return;
    }
    let yesCount = 0;
    const wtps: number[] = [];
    lines.forEach((line) => {
      const cols = line.split(",").map((s) => s.trim());
      if ((cols[1] || "").toLowerCase() === "yes") yesCount += 1;
      const w = Number(cols[2]);
      if (w > 0) wtps.push(w);
    });
    const intentPct = Math.round((yesCount / lines.length) * 100);
    const minW = wtps.length ? Math.min(...wtps) : proposal.validatedWtpMin;
    const maxW = wtps.length ? Math.max(...wtps) : proposal.validatedWtpMax;

    update({
      surveySampleSize: lines.length,
      positiveIntentPercent: intentPct,
      validatedWtpMin: minW,
      validatedWtpMax: maxW,
    });
    setCsvNotice(
      `Đã đồng bộ n=${lines.length} · Purchase Intent=${intentPct}% · WTP ${fmtVnd(minW)} – ${fmtVnd(maxW)}`
    );
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || "");
      setCsvText(text);
      parseCsv(text);
    };
    reader.readAsText(file);
  };

  const priceOk =
    proposal.validatedWtpMax <= 0 || proposal.sellingPriceVnd <= proposal.validatedWtpMax;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Persona Builder */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <h2 className="text-base font-bold text-slate-900">Customer Persona Builder</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <label className="block">
              <span className="font-semibold text-slate-600">Tên chân dung (Persona)</span>
              <input
                value={proposal.persona.name}
                onChange={(e) =>
                  update({ persona: { ...proposal.persona, name: e.target.value } })
                }
                className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </label>
            <label className="block">
              <span className="font-semibold text-slate-600">Độ tuổi &amp; Ngân sách</span>
              <input
                value={proposal.persona.disposableBudget}
                onChange={(e) =>
                  update({
                    persona: { ...proposal.persona, disposableBudget: e.target.value },
                  })
                }
                className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="font-semibold text-slate-600">Động lực mua hàng (Buying Motivation)</span>
              <textarea
                rows={2}
                value={proposal.persona.buyingMotivation}
                onChange={(e) =>
                  update({
                    persona: { ...proposal.persona, buyingMotivation: e.target.value },
                  })
                }
                className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="font-semibold text-slate-600">Rào cản mua hàng (Purchase Barriers)</span>
              <textarea
                rows={2}
                value={proposal.persona.purchaseBarriers}
                onChange={(e) =>
                  update({
                    persona: { ...proposal.persona, purchaseBarriers: e.target.value },
                  })
                }
                className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </label>
          </div>
        </div>

        {/* Google Forms CSV Analyzer */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Google Forms Survey / Wishlist CSV Analyzer
              </h2>
              <p className="text-xs text-slate-500">
                Định dạng cột: <code>Name,Intent(Yes/No),WTP_VND</code>
              </p>
            </div>
            <label className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer">
              <Upload className="w-3.5 h-3.5" /> Upload CSV
              <input type="file" accept=".csv" onChange={handleFileUpload} className="hidden" />
            </label>
          </div>
          <textarea
            rows={5}
            value={csvText}
            onChange={(e) => setCsvText(e.target.value)}
            placeholder={"Name,Intent,WTP
Minh Anh,Yes,115000
Gia Huy,Yes,125000
Quoc Bao,No,85000"}
            className="w-full p-2.5 text-xs font-mono border border-slate-300 rounded-lg"
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-2">
              <button
                onClick={() =>
                  setCsvText(
                    "Name,Intent,WTP\nMinh Anh,Yes,115000\nGia Huy,Yes,120000\nKhanh Linh,Yes,105000\nQuoc Bao,No,85000\nThao Vy,Yes,135000\nDuc Anh,Yes,110000"
                  )
                }
                className="text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
              >
                Nạp CSV mẫu
              </button>
              <button
                onClick={() => parseCsv(csvText)}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
              >
                Phân tích &amp; Cập nhật WTP
              </button>
            </div>
          </div>
          {csvNotice && (
            <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-800">
              {csvNotice}
            </div>
          )}
        </div>
      </div>

      {/* WTP & Demand Validation Funnel */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              WTP &amp; Demand Validation (Interest ≠ Purchase Intent ≠ Actual Purchase)
            </h2>
            <p className="text-xs text-slate-500">
              Khách chọn &quot;thích sản phẩm&quot; không đồng nghĩa sẽ trả tiền — tách biệt rõ 3 tầng bằng chứng
            </p>
          </div>
          <span
            className={`text-xs font-bold px-3 py-1 rounded-full ${
              priceOk ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
            }`}
          >
            Giá bán {fmtVnd(proposal.sellingPriceVnd)}{" "}
            {priceOk ? "≤ Trần WTP ✓" : "> Trần WTP (Cần điều chỉnh!)"}
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-3 text-xs">
          <label className="block">
            <span className="font-semibold text-slate-600">WTP Min (₫)</span>
            <input
              type="number"
              value={proposal.validatedWtpMin}
              onChange={(e) => update({ validatedWtpMin: Number(e.target.value) || 0 })}
              className="mt-1 w-full px-2.5 py-2 border rounded-lg"
            />
          </label>
          <label className="block">
            <span className="font-semibold text-slate-600">WTP Max (₫)</span>
            <input
              type="number"
              value={proposal.validatedWtpMax}
              onChange={(e) => update({ validatedWtpMax: Number(e.target.value) || 0 })}
              className="mt-1 w-full px-2.5 py-2 border rounded-lg"
            />
          </label>
          <label className="block">
            <span className="font-semibold text-slate-600">Cỡ mẫu (n)</span>
            <input
              type="number"
              value={proposal.surveySampleSize}
              onChange={(e) => update({ surveySampleSize: Number(e.target.value) || 0 })}
              className="mt-1 w-full px-2.5 py-2 border rounded-lg"
            />
          </label>
          <label className="block">
            <span className="font-semibold text-slate-600">Interest (%)</span>
            <input
              type="number"
              value={proposal.interestPercent}
              onChange={(e) => update({ interestPercent: Number(e.target.value) || 0 })}
              className="mt-1 w-full px-2.5 py-2 border rounded-lg"
            />
          </label>
          <label className="block">
            <span className="font-semibold text-slate-600">Purchase Intent (%)</span>
            <input
              type="number"
              value={proposal.positiveIntentPercent}
              onChange={(e) => update({ positiveIntentPercent: Number(e.target.value) || 0 })}
              className="mt-1 w-full px-2.5 py-2 border rounded-lg"
            />
          </label>
          <label className="block">
            <span className="font-semibold text-slate-600">Pre-order thực [T]</span>
            <input
              type="number"
              value={proposal.preorderCount}
              onChange={(e) => update({ preorderCount: Number(e.target.value) || 0 })}
              className="mt-1 w-full px-2.5 py-2 border rounded-lg font-bold text-indigo-700"
            />
          </label>
        </div>
      </div>
    </div>
  );
}
