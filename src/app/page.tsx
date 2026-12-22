"use client";

import { useEffect, useState } from "react";
import { Menu, BookOpen, Download } from "lucide-react";
import { useProposalStore } from "@/store/useProposalStore";
import { evaluateProposalHealth } from "@/lib/calculations";
import { exportProposalToMarkdown } from "@/lib/export/exporters";
import { downloadTextFile } from "@/lib/utils/format";
import { Sidebar } from "@/components/layout/Sidebar";
import { GlossaryModal } from "@/components/layout/GlossaryModal";
import { DashboardModule } from "@/components/modules/DashboardModule";
import { DiscoverModule } from "@/components/modules/DiscoverModule";
import { MarketModule } from "@/components/modules/MarketModule";
import { CustomerModule } from "@/components/modules/CustomerModule";
import { ProductModule } from "@/components/modules/ProductModule";
import { SourcingModule } from "@/components/modules/SourcingModule";
import { FinanceModule } from "@/components/modules/FinanceModule";
import { MarketingModule } from "@/components/modules/MarketingModule";
import { OperationsModule } from "@/components/modules/OperationsModule";
import { ProposalModule } from "@/components/modules/ProposalModule";

export default function HomePage() {
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);

  const activeTab = useProposalStore((s) => s.activeTab);
  const proposal = useProposalStore((s) => s.getActiveProposal());

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-sm text-slate-500">
        Đang khởi tạo TSC Startup Toolkit...
      </div>
    );
  }

  const health = evaluateProposalHealth(proposal);

  const renderActiveModule = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardModule />;
      case "discover":
        return <DiscoverModule />;
      case "market":
        return <MarketModule />;
      case "customer":
        return <CustomerModule />;
      case "product":
        return <ProductModule />;
      case "sourcing":
        return <SourcingModule />;
      case "finance":
        return <FinanceModule />;
      case "marketing":
        return <MarketingModule />;
      case "operations":
        return <OperationsModule />;
      case "proposal":
        return <ProposalModule />;
      default:
        return <DashboardModule />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50">
      <Sidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="no-print sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-slate-200 px-4 lg:px-6 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
              aria-label="Mở menu"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700 shrink-0">
                  {proposal.productCode || "PRD-NEW"}
                </span>
                <h1 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                  {proposal.productName || "(Chưa nhập tên sản phẩm)"}
                </h1>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">
                Golden Rule: Không nhập 0 VND cho chi phí chưa rõ — tick TBD &amp; gắn nhãn A/R/V/T
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span
              className={`hidden md:inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full border ${
                health.grade === "Ready for BOD"
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : health.grade === "Needs Revision"
                  ? "bg-amber-50 text-amber-700 border-amber-200"
                  : "bg-rose-50 text-rose-700 border-rose-200"
              }`}
            >
              {health.totalScore}/100 · {health.grade}
            </span>
            <button
              onClick={() => setGlossaryOpen(true)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 transition"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Công thức</span>
            </button>
            <button
              onClick={() =>
                downloadTextFile(
                  `${proposal.productCode || "TSC-Proposal"}.md`,
                  exportProposalToMarkdown(proposal),
                  "text/markdown;charset=utf-8"
                )
              }
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export .md</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-6 max-w-7xl w-full mx-auto">
          {renderActiveModule()}
        </main>
      </div>

      <GlossaryModal open={glossaryOpen} onClose={() => setGlossaryOpen(false)} />
    </div>
  );
}
