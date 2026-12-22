export type EvidenceStatus = "A" | "R" | "V" | "T";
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

export type ToolkitTab =
  | "dashboard"
  | "discover"
  | "market"
  | "customer"
  | "product"
  | "sourcing"
  | "finance"
  | "marketing"
  | "operations"
  | "proposal";

export interface OpportunityScoreInput {
  problemSeverity: number;
  frequency: number;
  marketReach: number;
  solutionFeasibility: number;
  teamAdvantage: number;
  commercialPotential: number;
}

export interface ScamperNotes {
  S: string;
  C: string;
  A: string;
  M: string;
  P: string;
  E: string;
  R: string;
}

export interface CompetitorItem {
  id: string;
  name: string;
  priceVnd: number;
  perceivedQuality: number; // 1-10
  channel: string;
  strengths: string;
  marketGap: string;
}

export interface CustomerPersona {
  name: string;
  ageRange: string;
  profile: string;
  disposableBudget: string;
  interests: string;
  buyingMotivation: string;
  purchaseBarriers: string;
}

export interface RiceFeature {
  id: string;
  name: string;
  reach: number;
  impact: 0.25 | 0.5 | 1 | 2 | 3;
  confidence: number;
  effort: number;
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
  isTbd: boolean;
  evidenceStatus: EvidenceStatus;
  sourceUrl?: string;
}

export interface MarketingFunnelInput {
  positioning: string;
  channels: string[];
  expectedReach: number;
  estimatedCrPercent: number;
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
  storageAndQcPlan: string;
}

export interface MilestoneItem {
  id: string;
  phase: string;
  deliverable: string;
  pic: string;
  raciRole: "R" | "A" | "C" | "I";
  deadline: string;
  status: "To Do" | "In Progress" | "Blocked" | "Done";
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
  probability: number;
  impact: number;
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

  // Discovery
  observation: string;
  painPoint: string;
  solutionIdea: string;
  scamper: ScamperNotes;
  opportunityScore: OpportunityScoreInput;

  // Section 02
  coreConcept: string;
  technicalSpecs: string;
  usp: string;
  customerJobs: string;
  painRelievers: string;
  gainCreators: string;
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
  interestPercent: number;
  positiveIntentPercent: number;
  preorderCount: number;
  persona: CustomerPersona;
  competitors: CompetitorItem[];

  // Section 04 - Product & Sourcing
  riceFeatures: RiceFeature[];
  bom: BomComponent[];
  suppliers: SupplierQuote[];

  // Section 05 - Finance
  plannedProductionQty: number;
  expectedSalesQty: number;
  sellingPriceVnd: number;
  contingencyPercent: number;
  targetMarginInput: number;
  costItems: CostLineItem[];
  unitEconomics: UnitEconomicsInput;

  // Section 06 - Marketing & Ops
  marketing: MarketingFunnelInput;
  operations: OperationsInput;
  milestones: MilestoneItem[];

  // Section 07 - Risk
  risks: RiskItem[];
}
