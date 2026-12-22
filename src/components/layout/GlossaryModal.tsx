"use client";

import { X, BookOpen } from "lucide-react";

interface GlossaryModalProps {
  open: boolean;
  onClose: () => void;
}

const FORMULAS = [
  {
    group: "Evidence Tiers (A/R/V/T)",
    formula: "A = Assumption · R = Researched · V = Verified · T = Tested",
    note: "Mọi số liệu đều gắn mức độ tin cậy. Golden Rule: Không bao giờ nhập 0 VND cho chi phí chưa rõ — hãy tick TBD.",
  },
  {
    group: "Market Sizing (TAM · SAM · SOM)",
    formula: "TAM = N × ARPC · SAM = TAM × Reachable% · SOM = SAM × Capture%",
    note: "Quy đổi SOM ra trần sản lượng bằng cách chia cho giá bán dự kiến.",
  },
  {
    group: "RICE Prioritization",
    formula: "RICE = (Reach × Impact × Confidence%) ÷ Effort",
    note: "Dùng để xếp hạng tính năng nên làm trước khi ngân sách/thời gian có hạn.",
  },
  {
    group: "Margin vs. Markup",
    formula: "Margin = (Price − Cost) ÷ Price · Markup = (Price − Cost) ÷ Cost",
    note: "Target Price = Unit Cost ÷ (1 − Target Margin%). Tránh nhầm Markup 50% với Margin 50%.",
  },
  {
    group: "Operating BEP vs. Cash BEP",
    formula: "Operating BEP = Fixed ÷ (P − VC) · Cash BEP = Total Batch Cost ÷ P",
    note: "Cash BEP cho biết cần bán tối thiểu bao nhiêu sản phẩm để thu hồi 100% tiền mặt đã chi cho cả lô hàng.",
  },
  {
    group: "Marketing Sales Gap",
    formula: "Sales Gap = (Expected Reach × Est. CR%) − Target Sales Qty",
    note: "Nếu Sales Gap âm, kế hoạch Marketing hiện tại không đủ kéo đơn đạt mục tiêu tài chính ở Section 05.",
  },
  {
    group: "Risk Score (5×5)",
    formula: "Score = Probability (1–5) × Impact (1–5)",
    note: "1–6 Low · 8–12 Moderate · 15–25 High (Bắt buộc có Contingency Plan trước khi nộp BOD).",
  },
];

export function GlossaryModal({ open, onClose }: GlossaryModalProps) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 no-print">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-600" />
            <h2 className="text-base font-bold text-slate-900">
              TSC Formula &amp; Standards Glossary
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 overflow-y-auto space-y-3">
          {FORMULAS.map((f) => (
            <div
              key={f.group}
              className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1"
            >
              <div className="text-xs font-bold text-indigo-700">{f.group}</div>
              <div className="text-xs font-mono font-semibold text-slate-900 bg-white px-2.5 py-1.5 rounded-lg border border-slate-200">
                {f.formula}
              </div>
              <p className="text-xs text-slate-600">{f.note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
