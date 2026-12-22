import { z } from "zod";

export const evidenceStatusSchema = z.enum(["A", "R", "V", "T"]);

export const costLineItemSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  costType: z.enum(["Variable", "Fixed", "One-time", "Contingency"]),
  description: z.string(),
  unit: z.string(),
  qty: z.number().min(0),
  unitCost: z.number().min(0),
  isTbd: z.boolean(),
  evidenceStatus: evidenceStatusSchema,
  sourceUrl: z.string().optional(),
});

export const proposalCoreSchema = z.object({
  productCode: z.string().min(3),
  productName: z.string().min(2),
  primaryProposer: z.string().min(2),
  plannedProductionQty: z.number().int().positive(),
  expectedSalesQty: z.number().int().min(0),
  sellingPriceVnd: z.number().positive(),
  ipCompliant: z.boolean(),
  costItems: z.array(costLineItemSchema).min(1),
});
