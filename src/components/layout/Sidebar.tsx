"use client";

import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  Lightbulb,
  PieChart,
  Users,
  Layers,
  Factory,
  Calculator,
  TrendingUp,
  ShieldAlert,
  FileCheck2,
  Plus,
  RotateCcw,
  X,
} from "lucide-react";
import { useProposalStore } from "@/store/useProposalStore";
import { evaluateProposalHealth } from "@/lib/calculations";
import type { ToolkitTab } from "@/types/proposal";

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_GROUPS: Array<{
  heading: string;
  items: Array<{ id: ToolkitTab; label: string; icon: LucideIcon }>;
}> = [
  {
    heading: "01 · Command Center",
    items: [{ id: "dashboard", label: "Dashboard & Health Check", icon: LayoutDashboard }],
  },
  {
    heading: "02 · Discover & Research",
    items: [
      { id: "discover", label: "Idea Discovery & SCAMPER", icon: Lightbulb },
      { id: "market", label: "Market TAM/SAM/SOM", icon: PieChart },
      { id: "customer", label: "Customer Lab & WTP", icon: Users },
    ],
  },
  {
    heading: "03 · Build & Source",
    items: [
      { id: "product", label: "Design, RICE & BOM", icon: Layers },
      { id: "sourcing", label: "Production & Supplier Hub", icon: Factory },
    ],
  },
  {
    heading: "04 · Finance & Growth",
    items: [
      { id: "finance", label: "Financial Lab & What-If", icon: Calculator },
      { id: "marketing", label: "Marketing & Sales Funnel", icon: TrendingUp },
    ],
  },
  {
    heading: "05 · Manage & Submit",
    items: [
      { id: "operations", label: "Operations & Risk Matrix", icon: ShieldAlert },
      { id: "proposal", label: "Proposal Builder & BOD", icon: FileCheck2 },
    ],
  },
];

export function Sidebar({ mobileOpen, onCloseMobile }: SidebarProps) {
  const proposals = useProposalStore((s) => s.proposals);
  const activeId = useProposalStore((s) => s.activeId);
  const activeTab = useProposalStore((s) => s.activeTab);
  const setActiveTab = useProposalStore((s) => s.setActiveTab);
  const setActiveId = useProposalStore((s) => s.setActiveId);
  const addBlankProposal = useProposalStore((s) => s.addBlankProposal);
  const resetDemo = useProposalStore((s) => s.resetDemo);
  const activeProposal = useProposalStore((s) => s.getActiveProposal());

  const health = evaluateProposalHealth(activeProposal);

  return (
    <>
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-slate-900/40 z-30 lg:hidden no-print"
        />
      )}
      <aside
        className={`no-print fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-white border-r border-slate-200 flex flex-col transition-transform duration-200 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-extrabold text-sm shadow-sm">
              TSC
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900 leading-tight">
                Startup Toolkit
              </div>
              <div className="text-[11px] text-slate-500">Product Dev · 2026–2027</div>
            </div>
          </div>
          <button
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
            aria-label="Đóng menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Active Proposal Switcher */}
        <div className="px-3 pt-3 pb-2 border-b border-slate-100 space-y-1.5">
          <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Proposal đang làm việc
          </label>
          <select
            value={activeId}
            onChange={(e) => setActiveId(e.target.value)}
            className="w-full text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {proposals.map((p) => (
              <option key={p.id} value={p.id}>
                {p.productCode} — {p.productName || "(Chưa đặt tên)"}
              </option>
            ))}
          </select>
        </div>

        {/* Navigation Groups */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1 text-sm">
          {NAV_GROUPS.map((group) => (
            <div key={group.heading} className="pt-2 first:pt-0">
              <div className="px-2.5 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {group.heading}
              </div>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        onCloseMobile();
                      }}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left transition ${
                        isActive
                          ? "bg-indigo-50 text-indigo-700 font-semibold"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate text-[13px]">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer Health Bar & Actions */}
        <div className="p-3 border-t border-slate-100 bg-slate-50/80 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">BOD Feasibility</span>
            <span className="font-bold text-indigo-700">{health.totalScore}/100</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
            <div
              className={`h-1.5 rounded-full transition-all duration-300 ${
                health.totalScore >= 75
                  ? "bg-emerald-500"
                  : health.totalScore >= 50
                  ? "bg-amber-500"
                  : "bg-rose-500"
              }`}
              style={{ width: `${health.totalScore}%` }}
            />
          </div>
          <div className="flex gap-1.5 pt-1">
            <button
              onClick={addBlankProposal}
              className="flex-1 inline-flex items-center justify-center gap-1 text-[11px] font-semibold px-2 py-1.5 rounded-md bg-indigo-600 text-white hover:bg-indigo-700 transition"
            >
              <Plus className="w-3 h-3" /> Tạo mới
            </button>
            <button
              onClick={resetDemo}
              className="inline-flex items-center justify-center gap-1 text-[11px] font-medium px-2.5 py-1.5 rounded-md bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 transition"
              title="Khôi phục dữ liệu mẫu"
            >
              <RotateCcw className="w-3 h-3" /> Mẫu
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
