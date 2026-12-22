export type EvidenceStatus = "A" | "R" | "V" | "T";
export type FieldPriority = "REQ" | "REC" | "OPT";
export type DevelopmentStage = "Idea" | "Research" | "Prototype" | "Tested";
export type ProductionMode = "DIY" | "Outsourced" | "Hybrid";
export type ProductCategory =
  | "Stationery"
  | "Accessories"
  | "Handmade"
  | "Fashion"
  | "Food"
  | "Digital/Service"
  | "Other";

export type CostType = "Variable" | "Fixed" | "One-time" | "Contingency";
export type Recommendation = "Approve" | "Research Further" | "Revise";

export interface EvidenceRecord {
  id: string;
  fieldKey: string;
  claim: string;
  status: EvidenceStatus;
  sourceUrl?: string;
  verifiedDate?: string;
  notes?: string;
}

export interface OpportunityScoreInput {
  problemSeverity: number; // 1-5
  frequency: number; // 1-5
  marketReach: number; // 1-5
  solutionFeasibility: number; // 1-5
  teamAdvantage: number; // 1-5
  commercialPotential: number; // 1-5
}

export interface RiceFeature {
  id: string;
  name: string;
  reach: number; // users/month or campaign reach
  impact: 0.25 | 0.5 | 1 | 2 | 3;
  confidence: number; // 0-100 (%)
  effort: number; // person-days or hours (>0)
}

export interface BomComponent {
  id: string;
  name: string;
  category: "Main Material" | "Packaging" | "Accessory" | "Label/Tag";
  qtyPerUnit: number;
  unitCostVnd: number;
  isTbd: boolean;
}

export interface SupplierQuote {
  id: string;
  name: string;
  role: "Primary" | "Backup";
  specialization: string;
  location: string;
  contact: string;
  moq: number;
  quotedUnitPrice: number;
  sampleCost: number;
  leadTimeDays: number;
  paymentTerms: string;
  evidenceStatus: EvidenceStatus;
  quoteUrl?: string;
  // Scores 1-5 for weighted supplier scoring
  priceScore: number;
  qualityScore: number;
  leadTimeScore: number;
  moqScore: number;
  communicationScore: number;
}

export interface CostLineItem {
  id: string;
  name: string;
  costType: CostType;
  description: string;
  unit: string;
  qty: number;
  unitCost: number;
  isTbd: boolean; // Golden Rule: NEVER enter 0 VND for unknown cost
  evidenceStatus: EvidenceStatus;
  sourceUrl?: string;
}

export interface MarketingFunnelInput {
  expectedReach: number;
  estimatedCrPercent: number; // e.g., 4.5 for 4.5%
  marketingSpendVnd: number;
  newCustomersAcquired: number;
  discountPercent: number;
  bundleQty: number;
}

export interface OperationsInput {
  totalWorkingHours: number;
  workersCount: number;
  minutesPerUnitDiy: number;
  availableDays: number;
  hoursPerDayPerWorker: number;
}

export interface UnitEconomicsInput {
  enabled: boolean;
  aovVnd: number;
  purchasesPerYear: number;
  retentionYears: number;
  monthlyRevenuePerCustomer: number;
  startingCustomers: number;
  lostCustomers: number;
}

export interface RiskItem {
  id: string;
  title: string;
  category:
    | "Market"
    | "Financial"
    | "Production"
    | "Supplier"
    | "Operational"
    | "Legal & IP"
    | "Marketing"
    | "Reputation";
  probability: number; // 1-5
  impact: number; // 1-5
  prevention: string;
  contingencyPlan: string;
  owner: string;
}

export interface ProductProposal {
  id: string;
  productCode: string;
  productName: string;
  submissionDate: string;
  stage: DevelopmentStage;
  primaryProposer: string;
  collaborators: string;
  department: string;
  productionMode: ProductionMode;
  category: ProductCategory;
  targetLaunchWindow: string;
  fundraisingPurpose: string;
  whyApprove: string;
  strongestEvidence: string;
  biggestChallenge: string;
  finalRecommendation: Recommendation;

  // Section 02
  coreConcept: string;
  technicalSpecs: string;
  usp: string;
  ipCompliant: boolean;
  ipOriginNote: string;

  // Section 03 - Market & Customer
  targetSegment: string;
  potentialCustomers: number;
  arpcVnd: number;
  samSharePercent: number;
  somCapturePercent: number;
  validatedWtpMin: number;
  validatedWtpMax: number;
  surveySampleSize: number;
  positiveIntentPercent: number;
  preorderCount: number;

  // Section 04 - Production & Design
  opportunityScore: OpportunityScoreInput;
  riceFeatures: RiceFeature[];
  bom: BomComponent[];
  suppliers: SupplierQuote[];

  // Section 05 - Finance
  plannedProductionQty: number;
  expectedSalesQty: number; // Usually 80% realistic baseline
  sellingPriceVnd: number;
  contingencyPercent: number; // 10-15%
  costItems: CostLineItem[];
  unitEconomics: UnitEconomicsInput;

  // Section 06 - Marketing & Ops
  marketing: MarketingFunnelInput;
  operations: OperationsInput;

  // Section 07 - Risk
  risks: RiskItem[];
}
