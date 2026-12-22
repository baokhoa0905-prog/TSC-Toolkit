import type { ProductProposal } from "@/types/proposal";
import {
  calculateFinancialMetrics,
  calculateMarketSizing,
  calculateMarketingFunnel,
  calculateThreeScenarios,
  evaluateProposalHealth,
} from "@/lib/calculations";
import { fmtVnd } from "@/lib/utils/format";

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
**THE STUDENT COUNCIL (TSC) · EVENT DEPARTMENT — PRODUCT DEVELOPMENT (2026–2027)**

- **Product ID**: ${p.productCode} | **Product Name**: ${p.productName}
- **Stage**: ${p.stage} | **Mode**: ${p.productionMode} | **Category**: ${p.category}
- **Primary Proposer**: ${p.primaryProposer}
- **BOD Feasibility Score**: **${health.totalScore}/100** (${health.grade})
- **Final Recommendation**: **${p.finalRecommendation}**

## SECTION 01. EXECUTIVE SNAPSHOT
- **Planned Production Qty**: ${p.plannedProductionQty} units
- **Proposed Selling Price**: ${fmtVnd(p.sellingPriceVnd)}
- **Est. Unit Production Cost**: ${fmtVnd(fin.productionCostPerUnit)}
- **Cash Break-Even Qty**: ${fin.cashBreakEvenQty ?? "N/A"} units | **Operating BEP**: ${fin.operatingBreakEvenQty ?? "N/A"} units
- **Expected Net Proceeds (Realistic)**: ${fmtVnd(fin.expectedNetProceeds)}
- **ROI on Capital Outlay**: ${fin.roiOnCapitalOutlayPercent?.toFixed(1) ?? "N/A"}%
- **Why TSC Should Approve**: ${p.whyApprove}

## SECTION 02. PRODUCT CONCEPT & IP COMPLIANCE
- **Core Concept**: ${p.coreConcept}
- **Technical Specs**: ${p.technicalSpecs}
- **USP**: ${p.usp}
- **IP Compliance**: ${p.ipCompliant ? "Verified" : "Pending"} — ${p.ipOriginNote}

## SECTION 03. MARKET SIZING (TAM · SAM · SOM) & DEMAND VALIDATION
- **TAM**: ${fmtVnd(mkt.tam)} | **SAM (${p.samSharePercent}%)**: ${fmtVnd(mkt.sam)} | **SOM (${p.somCapturePercent}%)**: ${fmtVnd(mkt.som)}
- **Validated WTP**: ${fmtVnd(p.validatedWtpMin)} – ${fmtVnd(p.validatedWtpMax)} (n=${p.surveySampleSize}, Intent=${p.positiveIntentPercent}%, Pre-orders=${p.preorderCount})

## SECTION 05. STANDARDIZED 3-SCENARIO FINANCIAL ANALYSIS
| Scenario | Expected Sales | Revenue | Total Expenses | Net Proceeds | ROI (%) |
|---|---:|---:|---:|---:|---:|
${scenarios
  .map(
    (s) =>
      `| ${s.label} | ${s.expectedSalesQty} | ${fmtVnd(s.expectedRevenue)} | ${fmtVnd(s.totalExpenses)} | ${fmtVnd(s.netProceeds)} | ${s.roiPercent?.toFixed(1) ?? "N/A"}% |`
  )
  .join("\n")}

## SECTION 06. MARKETING FUNNEL REALITY CHECK
- **Expected Reach**: ${p.marketing.expectedReach.toLocaleString("vi-VN")} | **Est. CR**: ${p.marketing.estimatedCrPercent}%
- **Expected Orders**: ${funnel.expectedOrders} | **Sales Gap**: ${funnel.salesGap >= 0 ? "+" : ""}${funnel.salesGap} units

## SECTION 07. RISK REGISTER & HEALTH AUDIT
${health.issues.map((i) => `- [${i.severity.toUpperCase()}] (${i.section}) ${i.message}`).join("\n")}
`;
}

export function exportCostItemsToCsv(p: ProductProposal): string {
  const header = "Item,CostType,Unit,Qty,UnitCostVND,IsTBD,Evidence,LineTotalVND";
  const rows = p.costItems.map((c) => {
    const total = c.isTbd ? "TBD" : String(c.qty * c.unitCost);
    return `"${c.name.replace(/"/g, '""')}",${c.costType},"${c.unit}",${c.qty},${c.unitCost},${c.isTbd},${c.evidenceStatus},${total}`;
  });
  return [header, ...rows].join("\n");
}
