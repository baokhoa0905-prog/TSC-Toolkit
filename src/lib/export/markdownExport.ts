import type { ProductProposal } from "@/types/proposal";
import {
  calculateFinancialMetrics,
  calculateMarketSizing,
  calculateMarketingFunnel,
  calculateThreeScenarios,
  evaluateProposalHealth,
} from "@/lib/calculations";

const fmt = (n: number | null) =>
  n === null ? "TBD" : Math.round(n).toLocaleString("vi-VN");

export function exportProposalToMarkdown(p: ProductProposal): string {
  const fin = calculateFinancialMetrics({
    costItems: p.costItems,
    contingencyPercent: p.contingencyPercent,
    plannedProductionQty: p.plannedProductionQty,
    expectedSalesQty: p.expectedSalesQty,
    sellingPriceVnd: p.sellingPriceVnd,
    totalWorkingHours: p.operations.totalWorkingHours,
  });
  const mkt = calculateMarketSizing(
    p.potentialCustomers,
    p.arpcVnd,
    p.samSharePercent,
    p.somCapturePercent,
    p.sellingPriceVnd
  );
  const funnel = calculateMarketingFunnel(
    p.marketing,
    p.expectedSalesQty,
    p.sellingPriceVnd,
    fin.variableCostPerUnit
  );
  const scenarios = calculateThreeScenarios(fin);
  const health = evaluateProposalHealth(p);

  return `# PRODUCT PROPOSAL & FEASIBILITY BRIEF
**THE STUDENT COUNCIL (TSC) · EVENT DEPARTMENT — PRODUCT DEVELOPMENT**

- **Product ID**: ${p.productCode} | **Name**: ${p.productName}
- **Stage**: ${p.stage} | **Mode**: ${p.productionMode} | **Category**: ${p.category}
- **Primary Proposer**: ${p.primaryProposer}
- **Feasibility Score**: **${health.totalScore}/100** (${health.grade})
- **Final Recommendation**: **${p.finalRecommendation}**

## SECTION 01. EXECUTIVE SNAPSHOT
- **Planned Production Qty**: ${p.plannedProductionQty} units
- **Proposed Selling Price**: ${fmt(p.sellingPriceVnd)} VND
- **Est. Unit Production Cost**: ${fmt(fin.productionCostPerUnit)} VND
- **Cash Break-Even Qty**: ${fin.cashBreakEvenQty ?? "N/A"} units
- **Expected Net Proceeds (Realistic)**: ${fmt(fin.expectedNetProceeds)} VND
- **ROI on Capital Outlay**: ${fin.roiOnCapitalOutlayPercent?.toFixed(1) ?? "N/A"}%

## SECTION 02. PRODUCT CONCEPT & IP COMPLIANCE
- **Core Concept**: ${p.coreConcept}
- **Technical Specs**: ${p.technicalSpecs}
- **USP**: ${p.usp}
- **IP Compliance**: ${p.ipCompliant ? "Verified" : "Pending"} — ${p.ipOriginNote}

## SECTION 03. MARKET SIZING (TAM · SAM · SOM)
- **TAM**: ${fmt(mkt.tam)} VND
- **SAM (${p.samSharePercent}%)**: ${fmt(mkt.sam)} VND
- **SOM (${p.somCapturePercent}%)**: ${fmt(mkt.som)} VND
- **Validated WTP**: ${fmt(p.validatedWtpMin)} – ${fmt(p.validatedWtpMax)} VND (n=${p.surveySampleSize}, Intent=${p.positiveIntentPercent}%, Pre-orders=${p.preorderCount})

## SECTION 05. STANDARDIZED 3-SCENARIO FINANCIAL ANALYSIS
| Scenario | Expected Sales | Revenue (VND) | Total Cost (VND) | Net Proceeds (VND) | ROI (%) |
|---|---:|---:|---:|---:|---:|
${scenarios
  .map(
    (s) =>
      `| ${s.label} | ${s.expectedSalesQty} | ${fmt(s.expectedRevenue)} | ${fmt(s.totalExpenses)} | ${fmt(s.netProceeds)} | ${s.roiPercent?.toFixed(1) ?? "N/A"}% |`
  )
  .join("\n")}

## SECTION 06. MARKETING FUNNEL REALITY CHECK
- **Expected Reach**: ${fmt(p.marketing.expectedReach)} | **Est. CR**: ${p.marketing.estimatedCrPercent}%
- **Expected Orders**: ${funnel.expectedOrders} | **Sales Gap**: ${funnel.salesGap >= 0 ? "+" : ""}${funnel.salesGap} units

## SECTION 07. PROPOSAL HEALTH AUDIT
${health.issues.map((i) => `- [${i.severity.toUpperCase()}] (${i.section}) ${i.message}`).join("\n")}
`;
}
