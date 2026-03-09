import { z } from "zod"

export const createInvitationSchema = z.object({
  templateId: z.string().uuid().optional(),
  title: z.string().min(1, "Invitation title is required"),
})

export const updateInvitationSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1).optional(),
  canvasJson: z.any().optional(),
  status: z.enum(["draft", "published"]).optional(),
})

export type CreateInvitationInput = z.infer<typeof createInvitationSchema>
export type UpdateInvitationInput = z.infer<typeof updateInvitationSchema>
