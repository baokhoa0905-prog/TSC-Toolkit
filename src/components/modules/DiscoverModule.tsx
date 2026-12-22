"use client";

import { useProposalStore } from "@/store/useProposalStore";
import { calculateOpportunityScore } from "@/lib/calculations";
import type { OpportunityScoreInput, ScamperNotes } from "@/types/proposal";

const SCAMPER_PROMPTS: Array<{ key: keyof ScamperNotes; title: string; prompt: string }> = [
  { key: "S", title: "Substitute", prompt: "Thay thế vật liệu/thành phần nào để giảm giá vốn hoặc tăng độ bền?" },
  { key: "C", title: "Combine", prompt: "Kết hợp 2 sản phẩm thành combo tăng AOV?" },
  { key: "A", title: "Adapt", prompt: "Áp dụng ý tưởng từ ngành khác (streetwear, NFC, blind-box)?" },
  { key: "M", title: "Modify", prompt: "Thay đổi kích thước, bao bì hoặc phiên bản giới hạn?" },
  { key: "P", title: "Put to another use", prompt: "Dùng làm quà tặng cựu học sinh hoặc vé vào cổng?" },
  { key: "E", title: "Eliminate", prompt: "Loại bỏ chi tiết thừa không tạo giá trị để tối ưu biên lãi?" },
  { key: "R", title: "Reverse", prompt: "Đảo ngược quy trình (Pre-order thu cọc trước khi sản xuất)?" },
];

const OPP_CRITERIA: Array<{ key: keyof OpportunityScoreInput; label: string }> = [
  { key: "problemSeverity", label: "Problem Severity (20%)" },
  { key: "frequency", label: "Frequency (15%)" },
  { key: "marketReach", label: "Market Reach (20%)" },
  { key: "solutionFeasibility", label: "Solution Feasibility (15%)" },
  { key: "teamAdvantage", label: "Team Advantage (10%)" },
  { key: "commercialPotential", label: "Commercial Potential (20%)" },
];

export function DiscoverModule() {
  const proposal = useProposalStore((s) => s.getActiveProposal());
  const update = useProposalStore((s) => s.updateActiveProposal);
  const oppScore = calculateOpportunityScore(proposal.opportunityScore);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900">
            Problem → Solution → Product Canvas
          </h2>
          <label className="block">
            <span className="text-xs font-semibold text-slate-600">
              1. Observation (Quan sát thực tế đời sống học đường)
            </span>
            <textarea
              rows={2}
              value={proposal.observation}
              onChange={(e) => update({ observation: e.target.value })}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-slate-600">
              2. Pain Point (Vấn đề / Nỗi đau chưa được giải quyết)
            </span>
            <textarea
              rows={2}
              value={proposal.painPoint}
              onChange={(e) => update({ painPoint: e.target.value })}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-slate-600">
              3. Solution &amp; Product Idea
            </span>
            <textarea
              rows={3}
              value={proposal.solutionIdea}
              onChange={(e) => update({ solutionIdea: e.target.value })}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </label>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Weighted Opportunity Score</h2>
              <p className="text-xs text-slate-500">Chấm điểm ý tưởng sơ bộ (1–5) theo 6 tiêu chí</p>
            </div>
            <span className="text-2xl font-extrabold text-indigo-700">{oppScore}/100</span>
          </div>
          <div className="space-y-3">
            {OPP_CRITERIA.map((c) => (
              <div key={c.key}>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <span>{c.label}</span>
                  <span className="font-bold text-indigo-700">
                    {proposal.opportunityScore[c.key]}/5
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={proposal.opportunityScore[c.key]}
                  onChange={(e) =>
                    update({
                      opportunityScore: {
                        ...proposal.opportunityScore,
                        [c.key]: Number(e.target.value),
                      },
                    })
                  }
                  className="w-full accent-indigo-600"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900">
          SCAMPER Idea Expansion Board (Lưu ghi chú trực tiếp)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {SCAMPER_PROMPTS.map((item) => (
            <div
              key={item.key}
              className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2"
            >
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-md bg-indigo-600 text-white text-xs font-extrabold flex items-center justify-center">
                  {item.key}
                </span>
                <span className="text-xs font-bold text-slate-900">{item.title}</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">{item.prompt}</p>
              <textarea
                rows={2}
                value={proposal.scamper[item.key]}
                onChange={(e) =>
                  update({
                    scamper: { ...proposal.scamper, [item.key]: e.target.value },
                  })
                }
                placeholder="Ghi ý tưởng cải tiến..."
                className="w-full text-xs p-2 rounded-lg border border-slate-200 bg-white"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
