import { z } from "zod"

export const weddingProfileSchema = z.object({
  partner1Name: z.string().min(1, "Partner 1 name is required"),
  partner2Name: z.string().min(1, "Partner 2 name is required"),
  weddingDate: z.string().optional(),
  venue: z.string().optional(),
  budgetTotal: z.coerce.number().min(0, "Budget must be positive").optional(),
  guestCountEstimate: z.coerce.number().int().min(0).optional(),
  style: z.enum([
    "classic", "rustic", "modern", "garden", "beach",
    "destination", "minimalist", "bohemian", "traditional_vietnamese",
  ]).optional(),
})

export type WeddingProfileInput = z.infer<typeof weddingProfileSchema>
