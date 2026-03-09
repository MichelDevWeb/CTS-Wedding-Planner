import { z } from "zod"

export const saveVendorSchema = z.object({
  vendorId: z.string().uuid(),
  notes: z.string().optional(),
  contractStatus: z.enum(["none", "pending", "signed", "completed"]).optional(),
  paymentSchedule: z.string().optional(),
})

export const updateSavedVendorSchema = z.object({
  id: z.string().uuid(),
  notes: z.string().optional(),
  contractStatus: z.enum(["none", "pending", "signed", "completed"]).optional(),
  paymentSchedule: z.string().optional(),
})

export type SaveVendorInput = z.infer<typeof saveVendorSchema>
export type UpdateSavedVendorInput = z.infer<typeof updateSavedVendorSchema>
