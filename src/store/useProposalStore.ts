"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ProductProposal } from "@/types/proposal";

export const DEFAULT_PROPOSAL: ProductProposal = {
  id: "prop-001",
  productCode: "PRD-001",
  productName: "TSC Heritage Enamel Pin & Lanyard Set",
  submissionDate: "22/12/2026",
  stage: "Prototype",
  primaryProposer: "Ngo Bao Khoa — Head of Product Development",
  collaborators: "Event Dept · Design & Finance Sub-team",
  department: "Event Department · Product Development",
  productionMode: "Outsourced",
  category: "Accessories",
  targetLaunchWindow: "Spring Fair 2027",
  fundraisingPurpose:
    "100% lợi nhuận ròng đóng góp quỹ học bổng và hoạt động cộng đồng TSC 2026–2027.",
  whyApprove:
    "Nhu cầu sưu tầm phụ kiện bản sắc trường rất cao, biên lãi gộp 55%+, hòa vốn tiền mặt chỉ sau 45% sản lượng.",
  strongestEvidence:
    "Khảo sát n=120 học sinh (68% ý định mua), 2 báo giá xưởng đã xác minh [V], 28 đơn đặt trước thử nghiệm [T].",
  biggestChallenge:
    "Thời gian gia công khuôn đúc kim loại 14 ngày; cần chốt cọc 50% trước Tết để kịp sự kiện.",
  finalRecommendation: "Approve",

  coreConcept:
    "Bộ ghim cài áo hợp kim kẽm tráng men cứng (hard enamel) kết hợp dây đeo thẻ dệt satin in chuyển nhiệt 2 mặt.",
  technicalSpecs:
    "Pin 30mm × 25mm, dày 2mm, mạ vàng mờ; Dây lanyard rộng 20mm dài 90cm kèm móc xoay kim loại; Hộp giấy kraft ép kim.",
  usp: "Thiết kế độc quyền phiên bản giới hạn 2026–2027 đánh số seri riêng, tích hợp thẻ NFC dẫn tới kỷ yếu số của TSC.",
  ipCompliant: true,
  ipOriginNote: "100% vector gốc do ban Design thiết kế, font bản quyền thương mại mở.",

  targetSegment: "Học sinh THPT, cựu học sinh và giáo viên toàn trường",
  potentialCustomers: 1200,
  arpcVnd: 120000,
  samSharePercent: 60,
  somCapturePercent: 25,
  validatedWtpMin: 85000,
  validatedWtpMax: 135000,
  surveySampleSize: 120,
  positiveIntentPercent: 68,
  preorderCount: 28,

  opportunityScore: {
    problemSeverity: 4,
    frequency: 3,
    marketReach: 5,
    solutionFeasibility: 4,
    teamAdvantage: 5,
    commercialPotential: 5,
  },
  riceFeatures: [
    { id: "r1", name: "Hard Enamel 2mm Gold-Plated Pin", reach: 300, impact: 3, confidence: 90, effort: 2 },
    { id: "r2", name: "Limited Edition Serial Numbering", reach: 200, impact: 2, confidence: 80, effort: 1 },
    { id: "r3", name: "NFC Digital Yearbook Tag", reach: 150, impact: 2, confidence: 70, effort: 3 },
  ],
  bom: [
    { id: "b1", name: "Zinc Alloy Enamel Pin", category: "Main Material", qtyPerUnit: 1, unitCostVnd: 22000, isTbd: false },
    { id: "b2", name: "Satin Printed Lanyard", category: "Accessory", qtyPerUnit: 1, unitCostVnd: 14000, isTbd: false },
    { id: "b3", name: "Kraft Backing Card & Box", category: "Packaging", qtyPerUnit: 1, unitCostVnd: 6500, isTbd: false },
  ],
  suppliers: [
    {
      id: "s1",
      name: "Xưởng Đúc Huy Hiệu Minh Phát (TP.HCM)",
      role: "Primary",
      specialization: "Hard enamel pin & lanyard in chuyển nhiệt",
      location: "Quận Tân Bình, TP.HCM",
      contact: "Zalo / Hotline đã xác minh",
      moq: 150,
      quotedUnitPrice: 36000,
      sampleCost: 450000,
      leadTimeDays: 14,
      paymentTerms: "Cọc 50%, thanh toán 50% khi QC đạt",
      evidenceStatus: "V",
      priceScore: 4,
      qualityScore: 5,
      leadTimeScore: 4,
      moqScore: 4,
      communicationScore: 5,
    },
    {
      id: "s2",
      name: "Công ty Quà Tặng Sáng Tạo Việt",
      role: "Backup",
      specialization: "Quà tặng sự kiện & móc khóa kim loại",
      location: "Quận 10, TP.HCM",
      contact: "Email báo giá PDF",
      moq: 100,
      quotedUnitPrice: 41000,
      sampleCost: 500000,
      leadTimeDays: 10,
      paymentTerms: "Cọc 40%, thanh toán 60% khi giao",
      evidenceStatus: "V",
      priceScore: 3,
      qualityScore: 4,
      leadTimeScore: 5,
      moqScore: 5,
      communicationScore: 4,
    },
  ],

  plannedProductionQty: 200,
  expectedSalesQty: 160,
  sellingPriceVnd: 110000,
  contingencyPercent: 10,
  costItems: [
    { id: "c1", name: "1. Raw Materials / Pin & Lanyard", costType: "Variable", description: "Báo giá xưởng Minh Phát (Pin + Lanyard)", unit: "bộ", qty: 200, unitCost: 36000, isTbd: false, evidenceStatus: "V" },
    { id: "c2", name: "2. Packaging & Thank-you Cards", costType: "Variable", description: "Hộp kraft + thiệp cảm ơn", unit: "bộ", qty: 200, unitCost: 6500, isTbd: false, evidenceStatus: "V" },
    { id: "c3", name: "3. Sample & Molding Fee", costType: "One-time", description: "Phí khuôn đúc & làm mẫu thử", unit: "lần", qty: 1, unitCost: 450000, isTbd: false, evidenceStatus: "V" },
    { id: "c4", name: "4. Inbound Shipping", costType: "Fixed", description: "Vận chuyển từ xưởng về trường", unit: "chuyến", qty: 1, unitCost: 150000, isTbd: false, evidenceStatus: "R" },
    { id: "c5", name: "5. Marketing & Booth Props", costType: "Fixed", description: "Standee, in poster, trang trí booth", unit: "gói", qty: 1, unitCost: 600000, isTbd: false, evidenceStatus: "R" },
    { id: "c6", name: "6. Transaction & QR Fees", costType: "Variable", description: "Phí nền tảng pre-order & túi đựng", unit: "bộ", qty: 200, unitCost: 2000, isTbd: false, evidenceStatus: "A" },
  ],
  unitEconomics: {
    enabled: false,
    aovVnd: 110000,
    purchasesPerYear: 1.5,
    retentionYears: 2,
    monthlyRevenuePerCustomer: 15000,
    startingCustomers: 160,
    lostCustomers: 20,
  },

  marketing: {
    expectedReach: 3200,
    estimatedCrPercent: 5.5,
    marketingSpendVnd: 600000,
    newCustomersAcquired: 160,
    discountPercent: 10,
    bundleQty: 2,
  },
  operations: {
    totalWorkingHours: 64,
    workersCount: 6,
    minutesPerUnitDiy: 8,
    availableDays: 5,
    hoursPerDayPerWorker: 2,
  },

  risks: [
    {
      id: "rk1",
      title: "Xưởng giao trễ lịch sự kiện Spring Fair",
      category: "Supplier",
      probability: 3,
      impact: 5,
      prevention: "Đặt hàng sớm hơn deadline 10 ngày và có điều khoản phạt trễ.",
      contingencyPlan: "Kích hoạt Backup Supplier (Lead time 10 ngày) và mở bán Voucher Pre-order nhận hàng sau.",
      owner: "Production Lead",
    },
    {
      id: "rk2",
      title: "Tồn kho sau khi kết thúc sự kiện",
      category: "Market",
      probability: 2,
      impact: 4,
      prevention: "Chạy đợt Pre-order trước khi chốt số lượng đúc lô 2.",
      contingencyPlan: "Gom combo giảm 15% bán online qua fanpage TSC và tặng kèm sự kiện tiếp theo.",
      owner: "Marketing Lead",
    },
  ],
};

interface ProposalStore {
  proposals: ProductProposal[];
  activeId: string;
  getActiveProposal: () => ProductProposal;
  updateActiveProposal: (patch: Partial<ProductProposal>) => void;
  setActiveId: (id: string) => void;
  resetDemo: () => void;
}

export const useProposalStore = create<ProposalStore>()(
  persist(
    (set, get) => ({
      proposals: [DEFAULT_PROPOSAL],
      activeId: DEFAULT_PROPOSAL.id,
      getActiveProposal: () =>
        get().proposals.find((p) => p.id === get().activeId) ?? get().proposals[0],
      updateActiveProposal: (patch) =>
        set((state) => ({
          proposals: state.proposals.map((p) =>
            p.id === state.activeId ? { ...p, ...patch } : p
          ),
        })),
      setActiveId: (id) => set({ activeId: id }),
      resetDemo: () => set({ proposals: [DEFAULT_PROPOSAL], activeId: DEFAULT_PROPOSAL.id }),
    }),
    { name: "tsc-startup-toolkit-v1" }
  )
);
