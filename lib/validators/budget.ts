import { z } from "zod"

export const createBudgetItemSchema = z.object({
  categoryId: z.string().uuid("Invalid category"),
  name: z.string().min(1, "Item name is required"),
  estimatedCost: z.number().min(0, "Cost must be positive"),
  actualCost: z.number().min(0, "Cost must be positive").optional(),
  paymentStatus: z.enum(["unpaid", "deposit_paid", "fully_paid"]).optional(),
  vendorId: z.string().uuid().optional().nullable(),
  note: z.string().optional(),
})

export const updateBudgetItemSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).optional(),
  estimatedCost: z.number().min(0).optional(),
  actualCost: z.number().min(0).optional(),
  paymentStatus: z.enum(["unpaid", "deposit_paid", "fully_paid"]).optional(),
  note: z.string().optional(),
})

export type CreateBudgetItemInput = z.infer<typeof createBudgetItemSchema>
export type UpdateBudgetItemInput = z.infer<typeof updateBudgetItemSchema>
