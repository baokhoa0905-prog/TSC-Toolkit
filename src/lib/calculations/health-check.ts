import type { ProductProposal, ToolkitTab } from "@/types/proposal";
import { calculateFinancialMetrics } from "./finance";
import { calculateMarketingFunnel } from "./marketing";
import { calculateOperationsCapacity } from "./operations";
import { auditRisks } from "./risk";

export interface HealthCheckIssue {
  severity: "blocker" | "warning" | "pass";
  code: string;
  message: string;
  section: string;
  targetTab: ToolkitTab;
}

export interface FeasibilityScorecard {
  totalScore: number;
  grade: "Ready for BOD" | "Needs Revision" | "High Risk / Incomplete";
  dimensions: {
    marketDemand: number;
    financialViability: number;
    evidenceQuality: number;
    marketingAlignment: number;
    operationsAndRisk: number;
  };
  issues: HealthCheckIssue[];
}

export function evaluateProposalHealth(proposal: ProductProposal): FeasibilityScorecard {
  const issues: HealthCheckIssue[] = [];

  const finance = calculateFinancialMetrics({
    costItems: proposal.costItems,
    contingencyPercent: proposal.contingencyPercent,
    plannedProductionQty: proposal.plannedProductionQty,
    expectedSalesQty: proposal.expectedSalesQty,
    sellingPriceVnd: proposal.sellingPriceVnd,
    totalWorkingHours: proposal.operations.totalWorkingHours,
  });

  const funnel = calculateMarketingFunnel(
    proposal.marketing,
    proposal.expectedSalesQty,
    proposal.sellingPriceVnd,
    finance.variableCostPerUnit
  );

  const ops = calculateOperationsCapacity(
    proposal.operations,
    proposal.plannedProductionQty
  );

  const riskAudit = auditRisks(proposal.risks);

  if (!proposal.productName.trim() || !proposal.primaryProposer.trim()) {
    issues.push({
      severity: "blocker",
      code: "MISSING_REQ_IDENTITY",
      message: "Thiếu Product Name hoặc Primary Proposer [REQ] tại Section 01.",
      section: "Section 01",
      targetTab: "dashboard",
    });
  }

  if (finance.costSummary.tbdItemCount > 0) {
    issues.push({
      severity: "warning",
      code: "TBD_COSTS_PENDING",
      message: `Còn ${finance.costSummary.tbdItemCount} hạng mục chi phí đang là TBD (chưa xác minh báo giá).`,
      section: "Section 05",
      targetTab: "finance",
    });
  }

  if (proposal.validatedWtpMax > 0 && proposal.sellingPriceVnd > proposal.validatedWtpMax) {
    issues.push({
      severity: "blocker",
      code: "PRICE_EXCEEDS_WTP",
      message: `Giá bán (${proposal.sellingPriceVnd.toLocaleString("vi-VN")} ₫) vượt trần WTP khảo sát (${proposal.validatedWtpMax.toLocaleString("vi-VN")} ₫).`,
      section: "Section 03 & 05",
      targetTab: "customer",
    });
  }

  if (finance.expectedNetProceeds <= 0) {
    issues.push({
      severity: "blocker",
      code: "NEGATIVE_NET_PROCEEDS",
      message: "Lợi nhuận ròng dự kiến (Realistic) <= 0 ₫. Cần điều chỉnh giá bán hoặc tối ưu giá vốn.",
      section: "Section 05",
      targetTab: "finance",
    });
  }

  if (!funnel.isFunnelSufficient) {
    issues.push({
      severity: "warning",
      code: "NEGATIVE_SALES_GAP",
      message: `Marketing Sales Gap âm (${funnel.salesGap} đơn): Phễu hiện tại không đủ đạt mục tiêu bán hàng.`,
      section: "Section 06",
      targetTab: "marketing",
    });
  }

  if (
    proposal.productionMode !== "Outsourced" &&
    ops.maxTotalCapacity !== null &&
    proposal.plannedProductionQty > ops.maxTotalCapacity
  ) {
    issues.push({
      severity: "warning",
      code: "EXCEEDS_DIY_CAPACITY",
      message: `Sản lượng kế hoạch (${proposal.plannedProductionQty}) vượt công suất DIY tối đa (${ops.maxTotalCapacity}).`,
      section: "Section 04 & 06",
      targetTab: "sourcing",
    });
  }

  if (!proposal.ipCompliant) {
    issues.push({
      severity: "blocker",
      code: "IP_UNVERIFIED",
      message: "Chưa xác nhận tuân thủ bản quyền & sở hữu trí tuệ (IP Compliance) [REQ].",
      section: "Section 02",
      targetTab: "product",
    });
  }

  if (riskAudit.unmitigatedHighRisks.length > 0) {
    issues.push({
      severity: "blocker",
      code: "HIGH_RISK_NO_CONTINGENCY",
      message: `Có ${riskAudit.unmitigatedHighRisks.length} rủi ro mức High (P×I >= 15) chưa có Contingency Plan bắt buộc.`,
      section: "Section 07",
      targetTab: "operations",
    });
  }

  if (issues.length === 0) {
    issues.push({
      severity: "pass",
      code: "ALL_CHECKS_PASSED",
      message: "Tất cả tiêu chuẩn BOD, dữ liệu A/R/V/T và kiểm tra chéo đều đạt yêu cầu.",
      section: "Global Audit",
      targetTab: "proposal",
    });
  }

  const marketDemand = Math.min(
    20,
    (proposal.surveySampleSize >= 50 ? 8 : proposal.surveySampleSize >= 20 ? 4 : 1) +
      (proposal.positiveIntentPercent >= 40 ? 6 : 2) +
      (proposal.preorderCount > 0 ? 6 : 0)
  );

  const financialViability = Math.min(
    25,
    (finance.expectedNetProceeds > 0 ? 10 : 0) +
      ((finance.grossMarginPercent ?? 0) >= 35
        ? 8
        : (finance.grossMarginPercent ?? 0) >= 20
        ? 4
        : 0) +
      ((finance.roiOnCapitalOutlayPercent ?? 0) >= 25
        ? 7
        : (finance.roiOnCapitalOutlayPercent ?? 0) > 0
        ? 3
        : 0)
  );

  const verifiedCostRatio =
    proposal.costItems.length > 0
      ? proposal.costItems.filter(
          (c) => !c.isTbd && (c.evidenceStatus === "V" || c.evidenceStatus === "T")
        ).length / proposal.costItems.length
      : 0;
  const evidenceQuality = Math.round(verifiedCostRatio * 20);

  const marketingAlignment = funnel.isFunnelSufficient
    ? 15
    : funnel.expectedOrders > 0
    ? 8
    : 2;

  const operationsAndRisk = Math.min(
    20,
    (proposal.ipCompliant ? 6 : 0) +
      (riskAudit.unmitigatedHighRisks.length === 0 ? 8 : 0) +
      (proposal.suppliers.length >= 2 || proposal.productionMode === "DIY" ? 6 : 3)
  );

  const totalScore =
    marketDemand +
    financialViability +
    evidenceQuality +
    marketingAlignment +
    operationsAndRisk;

  const hasBlockers = issues.some((i) => i.severity === "blocker");
  const grade: FeasibilityScorecard["grade"] =
    !hasBlockers && totalScore >= 75
      ? "Ready for BOD"
      : totalScore >= 50
      ? "Needs Revision"
      : "High Risk / Incomplete";

  return {
    totalScore,
    grade,
    dimensions: {
      marketDemand,
      financialViability,
      evidenceQuality,
      marketingAlignment,
      operationsAndRisk,
    },
    issues,
  };
}
