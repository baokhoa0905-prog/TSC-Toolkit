"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ProductProposal, ToolkitTab } from "@/types/proposal";

export const SAMPLE_PROPOSAL_1: ProductProposal = {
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
    "Nhu cầu sưu tầm phụ kiện bản sắc trường rất cao, biên lãi gộp 55%+, hòa vốn tiền mặt chỉ sau 50% sản lượng.",
  strongestEvidence:
    "Khảo sát n=120 học sinh (68% ý định mua), 2 báo giá xưởng đã xác minh [V], 28 đơn đặt trước thử nghiệm [T].",
  biggestChallenge:
    "Thời gian gia công khuôn đúc kim loại 14 ngày; cần chốt cọc 50% trước Tết để kịp sự kiện.",
  finalRecommendation: "Approve",

  observation:
    "Học sinh thường dùng dây đeo thẻ trường mặc định dễ hỏng và thiếu phụ kiện mang bản sắc riêng khi tham gia sự kiện.",
  painPoint:
    "Phụ kiện trường hiện tại đơn điệu, không có giá trị sưu tầm hoặc làm quà tặng kỷ niệm cho học sinh cuối cấp.",
  solutionIdea:
    "Thiết kế bộ Enamel Pin tráng men cứng kèm dây Lanyard satin phiên bản giới hạn theo chủ đề năm học 2026–2027.",
  scamper: {
    S: "Thay móc nhựa dễ gãy bằng móc xoay hợp kim mạ vàng mờ.",
    C: "Kết hợp Enamel Pin + Lanyard + thẻ NFC kỷ yếu số thành bộ sưu tầm.",
    A: "Áp dụng mô hình thẻ sưu tầm đánh số seri từ ngành streetwear/merch.",
    M: "Nâng độ dày pin lên 2mm tráng men cứng (hard enamel) cho cảm giác cao cấp.",
    P: "Dùng làm quà tặng cựu học sinh và khách mời sự kiện trường.",
    E: "Loại bỏ hộp nhựa PVC gây lãng phí, chuyển sang hộp giấy kraft ép kim.",
    R: "Mở đặt trước (Pre-order) thu cọc trước khi chốt số lượng đúc đợt 2.",
  },
  opportunityScore: {
    problemSeverity: 4,
    frequency: 3,
    marketReach: 5,
    solutionFeasibility: 4,
    teamAdvantage: 5,
    commercialPotential: 5,
  },

  coreConcept:
    "Bộ ghim cài áo hợp kim kẽm tráng men cứng (hard enamel) kết hợp dây đeo thẻ dệt satin in chuyển nhiệt 2 mặt.",
  technicalSpecs:
    "Pin 30mm × 25mm, dày 2mm, mạ vàng mờ; Dây lanyard rộng 20mm dài 90cm kèm móc xoay kim loại; Hộp giấy kraft ép kim.",
  usp: "Thiết kế độc quyền phiên bản giới hạn 2026–2027 đánh số seri 001–200, tích hợp thẻ QR/NFC dẫn tới kỷ yếu số TSC.",
  customerJobs: "Thể hiện niềm tự hào trường học, đeo thẻ học sinh hằng ngày, lưu giữ kỷ niệm năm học.",
  painRelievers: "Chống đứt gãy móc dây, chất liệu kim loại không phai màu, đóng gói sẵn làm quà tặng.",
  gainCreators: "Cảm giác sở hữu phiên bản giới hạn có số seri riêng, đồng bộ thẩm mỹ với đồng phục.",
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
  interestPercent: 84,
  positiveIntentPercent: 68,
  preorderCount: 28,
  persona: {
    name: "Minh Anh (Học sinh lớp 11–12 năng động)",
    ageRange: "16–18 tuổi",
    profile: "Tham gia nhiều CLB, thích phụ kiện gắn balo và đồ lưu niệm phiên bản giới hạn.",
    disposableBudget: "100.000 – 200.000 ₫ / sự kiện",
    interests: "Thiết kế aesthetic, chụp ảnh kỷ yếu, ủng hộ hoạt động gây quỹ cộng đồng.",
    buyingMotivation: "Đẹp, độc quyền năm học, có ý nghĩa gây quỹ học bổng.",
    purchaseBarriers: "Sợ giá quá cao so với tiền tiêu vặt hoặc giao hàng trễ sau sự kiện.",
  },
  competitors: [
    {
      id: "cp1",
      name: "Local Brand Pin (Shopee)",
      priceVnd: 95000,
      perceivedQuality: 7,
      channel: "Shopee / TikTok",
      strengths: "Mẫu mã đa dạng, giao nhanh",
      marketGap: "Không mang bản sắc và biểu tượng riêng của trường",
    },
    {
      id: "cp2",
      name: "CLB Khác — Sticker & Keychain",
      priceVnd: 45000,
      perceivedQuality: 5,
      channel: "Booth sự kiện",
      strengths: "Giá rẻ, dễ mua bốc đồng",
      marketGap: "Thiếu tính sưu tầm cao cấp và độ bền lâu dài",
    },
  ],

  riceFeatures: [
    { id: "r1", name: "Hard Enamel 2mm Gold-Plated Pin", reach: 300, impact: 3, confidence: 90, effort: 2 },
    { id: "r2", name: "Limited Edition Serial Numbering", reach: 200, impact: 2, confidence: 80, effort: 1 },
    { id: "r3", name: "NFC Digital Yearbook Tag", reach: 150, impact: 2, confidence: 70, effort: 3 },
  ],
  bom: [
    { id: "b1", name: "Zinc Alloy Hard Enamel Pin", category: "Main Material", qtyPerUnit: 1, unitCostVnd: 22000, isTbd: false },
    { id: "b2", name: "Satin Printed Lanyard + Swivel Hook", category: "Accessory", qtyPerUnit: 1, unitCostVnd: 14000, isTbd: false },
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
  targetMarginInput: 50,
  costItems: [
    { id: "c1", name: "1. Raw Materials / Pin & Lanyard", costType: "Variable", description: "Báo giá xưởng Minh Phát (Pin + Lanyard)", unit: "bộ", qty: 200, unitCost: 36000, isTbd: false, evidenceStatus: "V" },
    { id: "c2", name: "2. Packaging & Thank-you Cards", costType: "Variable", description: "Hộp kraft + thiệp cảm ơn", unit: "bộ", qty: 200, unitCost: 6500, isTbd: false, evidenceStatus: "V" },
    { id: "c3", name: "3. Sample & Molding Fee", costType: "One-time", description: "Phí khuôn đúc & làm mẫu thử", unit: "lần", qty: 1, unitCost: 450000, isTbd: false, evidenceStatus: "V" },
    { id: "c4", name: "4. Inbound Shipping & Logistics", costType: "Fixed", description: "Vận chuyển từ xưởng về trường", unit: "chuyến", qty: 1, unitCost: 150000, isTbd: false, evidenceStatus: "R" },
    { id: "c5", name: "5. Marketing & Booth Props", costType: "Fixed", description: "Standee, in poster, trang trí booth", unit: "gói", qty: 1, unitCost: 600000, isTbd: false, evidenceStatus: "R" },
    { id: "c6", name: "6. Transaction & QR Fees", costType: "Variable", description: "Phí nền tảng pre-order & túi đựng", unit: "bộ", qty: 200, unitCost: 2000, isTbd: false, evidenceStatus: "A" },
  ],
  unitEconomics: {
    enabled: true,
    aovVnd: 110000,
    purchasesPerYear: 1.5,
    retentionYears: 2,
    monthlyRevenuePerCustomer: 15000,
    startingCustomers: 160,
    lostCustomers: 20,
  },

  marketing: {
    positioning: "Phụ kiện kỷ niệm phiên bản giới hạn 2026–2027 — 100% gây quỹ cộng đồng TSC.",
    channels: ["Facebook", "Instagram", "Pre-order Form", "Event Booth"],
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
    storageAndQcPlan: "Lưu kho tại phòng Hội đồng Học sinh, kiểm định 100% bề mặt men & khóa móc trước khi đóng hộp.",
  },
  milestones: [
    { id: "m1", phase: "1. Market Research & Sourcing", deliverable: "Survey summary (n>=100), 2 verified quotes", pic: "Research Lead", raciRole: "R", deadline: "05/01/2027", status: "Done" },
    { id: "m2", phase: "2. Design & Prototyping", deliverable: "Vector print files, physical sample QC", pic: "Design Lead", raciRole: "R", deadline: "12/01/2027", status: "In Progress" },
    { id: "m3", phase: "3. Demand Validation / Pre-order", deliverable: "Confirmed pre-order list wave 1", pic: "Marketing Lead", raciRole: "A", deadline: "18/01/2027", status: "To Do" },
    { id: "m4", phase: "4. Bulk Production & 100% QC", deliverable: "QC-passed finished inventory", pic: "Production Lead", raciRole: "R", deadline: "02/02/2027", status: "To Do" },
    { id: "m5", phase: "5. Marketing Launch & Booth Sales", deliverable: "Published assets, daily sales log", pic: "Event Ops", raciRole: "R", deadline: "14/02/2027", status: "To Do" },
    { id: "m6", phase: "6. Financial Settlement & Closeout", deliverable: "Audited financial report for BOD", pic: "Finance Lead", raciRole: "A", deadline: "20/02/2027", status: "To Do" },
  ],
  risks: [
    {
      id: "rk1",
      title: "Xưởng giao trễ lịch sự kiện Spring Fair",
      category: "Supplier",
      probability: 3,
      impact: 5,
      prevention: "Đặt cọc sớm hơn deadline 10 ngày và có điều khoản phạt trễ.",
      contingencyPlan: "Kích hoạt Backup Supplier (Lead time 10 ngày) và mở Voucher Pre-order nhận hàng sau.",
      owner: "Production Lead",
    },
    {
      id: "rk2",
      title: "Tồn kho sau khi kết thúc sự kiện",
      category: "Market",
      probability: 2,
      impact: 4,
      prevention: "Chạy đợt Pre-order trước khi chốt số lượng đúc lô 2.",
      contingencyPlan: "Gom combo giảm 15% bán online qua fanpage TSC và tái sử dụng cho sự kiện tiếp theo.",
      owner: "Marketing Lead",
    },
    {
      id: "rk3",
      title: "Lỗi tráng men hoặc trầy xước bề mặt pin",
      category: "Production",
      probability: 2,
      impact: 4,
      prevention: "Duyệt mẫu thật trước khi đúc hàng loạt, QC 100% khi nhận.",
      contingencyPlan: "Áp dụng điều khoản đổi trả miễn phí với xưởng + quỹ dự phòng 10%.",
      owner: "QC Lead",
    },
  ],
};

export const SAMPLE_PROPOSAL_2: ProductProposal = {
  ...SAMPLE_PROPOSAL_1,
  id: "prop-002",
  productCode: "PRD-002",
  productName: "TSC Heavyweight Canvas Tote Bag",
  stage: "Research",
  category: "Fashion",
  plannedProductionQty: 150,
  expectedSalesQty: 120,
  sellingPriceVnd: 125000,
  validatedWtpMin: 95000,
  validatedWtpMax: 140000,
  surveySampleSize: 85,
  positiveIntentPercent: 54,
  preorderCount: 12,
  costItems: [
    { id: "c1", name: "1. Canvas 16oz Tote + Screen Print", costType: "Variable", description: "Xưởng may vải bố Quận 12", unit: "túi", qty: 150, unitCost: 46000, isTbd: false, evidenceStatus: "V" },
    { id: "c2", name: "2. Woven Label & Packaging", costType: "Variable", description: "Tag vải + túi giấy", unit: "túi", qty: 150, unitCost: 6000, isTbd: false, evidenceStatus: "R" },
    { id: "c3", name: "3. Sample Print", costType: "One-time", description: "In mẫu thử 2 màu", unit: "lần", qty: 1, unitCost: 250000, isTbd: false, evidenceStatus: "V" },
    { id: "c4", name: "4. Marketing & Booth", costType: "Fixed", description: "Poster & standee", unit: "gói", qty: 1, unitCost: 500000, isTbd: false, evidenceStatus: "A" },
  ],
};

export function createBlankProposal(index: number): ProductProposal {
  return {
    ...SAMPLE_PROPOSAL_1,
    id: `prop-${Date.now()}`,
    productCode: `PRD-00${index}`,
    productName: "",
    primaryProposer: "",
    stage: "Idea",
    ipCompliant: false,
    ipOriginNote: "",
    plannedProductionQty: 100,
    expectedSalesQty: 80,
    sellingPriceVnd: 80000,
    surveySampleSize: 0,
    positiveIntentPercent: 0,
    preorderCount: 0,
    costItems: [
      { id: "c1", name: "1. Raw Materials", costType: "Variable", description: "Chưa có báo giá", unit: "sp", qty: 100, unitCost: 25000, isTbd: true, evidenceStatus: "A" },
      { id: "c2", name: "2. Packaging & Tags", costType: "Variable", description: "Chưa có báo giá", unit: "sp", qty: 100, unitCost: 5000, isTbd: true, evidenceStatus: "A" },
      { id: "c3", name: "3. Marketing & Booth", costType: "Fixed", description: "Dự trù cơ bản", unit: "gói", qty: 1, unitCost: 400000, isTbd: false, evidenceStatus: "A" },
    ],
    risks: [
      {
        id: "rk1",
        title: "Nhu cầu thực tế thấp hơn dự kiến",
        category: "Market",
        probability: 3,
        impact: 5,
        prevention: "Khảo sát WTP trước khi đặt cọc",
        contingencyPlan: "",
        owner: "Marketing Lead",
      },
    ],
  };
}

interface ProposalStore {
  proposals: ProductProposal[];
  activeId: string;
  activeTab: ToolkitTab;
  setActiveTab: (tab: ToolkitTab) => void;
  setActiveId: (id: string) => void;
  getActiveProposal: () => ProductProposal;
  updateActiveProposal: (patch: Partial<ProductProposal>) => void;
  addBlankProposal: () => void;
  importProposalJson: (proposal: ProductProposal) => void;
  resetDemo: () => void;
}

export const useProposalStore = create<ProposalStore>()(
  persist(
    (set, get) => ({
      proposals: [SAMPLE_PROPOSAL_1, SAMPLE_PROPOSAL_2],
      activeId: SAMPLE_PROPOSAL_1.id,
      activeTab: "dashboard",
      setActiveTab: (tab) => set({ activeTab: tab }),
      setActiveId: (id) => set({ activeId: id }),
      getActiveProposal: () =>
        get().proposals.find((p) => p.id === get().activeId) ?? get().proposals[0],
      updateActiveProposal: (patch) =>
        set((state) => ({
          proposals: state.proposals.map((p) =>
            p.id === state.activeId ? { ...p, ...patch } : p
          ),
        })),
      addBlankProposal: () => {
        const next = createBlankProposal(get().proposals.length + 1);
        set((state) => ({
          proposals: [...state.proposals, next],
          activeId: next.id,
          activeTab: "dashboard",
        }));
      },
      importProposalJson: (proposal) => {
        const cloned = { ...proposal, id: `prop-${Date.now()}` };
        set((state) => ({
          proposals: [...state.proposals, cloned],
          activeId: cloned.id,
          activeTab: "dashboard",
        }));
      },
      resetDemo: () =>
        set({
          proposals: [SAMPLE_PROPOSAL_1, SAMPLE_PROPOSAL_2],
          activeId: SAMPLE_PROPOSAL_1.id,
          activeTab: "dashboard",
        }),
    }),
    { name: "tsc-startup-toolkit-v2" }
  )
);
