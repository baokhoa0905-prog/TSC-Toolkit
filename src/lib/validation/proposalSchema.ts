import { z } from "zod";

export const evidenceStatusSchema = z.enum(["A", "R", "V", "T"]);

export const costLineItemSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1, "Tên hạng mục chi phí không được trống"),
  costType: z.enum(["Variable", "Fixed", "One-time", "Contingency"]),
  description: z.string(),
  unit: z.string(),
  qty: z.number().min(0),
  unitCost: z.number().min(0),
  isTbd: z.boolean(),
  evidenceStatus: evidenceStatusSchema,
  sourceUrl: z.string().url().optional().or(z.literal("")),
});

export const proposalCoreSchema = z.object({
  productCode: z.string().min(3, "Mã sản phẩm cần theo định dạng PRD-001"),
  productName: z.string().min(2, "Bắt buộc nhập tên sản phẩm [REQ]"),
  primaryProposer: z.string().min(2, "Bắt buộc nhập người đề xuất chính [REQ]"),
  plannedProductionQty: z.number().int().positive("Sản lượng dự kiến phải > 0"),
  expectedSalesQty: z.number().int().min(0),
  sellingPriceVnd: z.number().positive("Giá bán dự kiến phải > 0 VND"),
  ipCompliant: z.boolean(),
  costItems: z.array(costLineItemSchema).min(1),
});
