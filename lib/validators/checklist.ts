import { z } from "zod"

export const createChecklistItemSchema = z.object({
  title: z.string().min(1, "Task title is required"),
  description: z.string().optional(),
  dueDate: z.string().optional(),
  categoryId: z.string().uuid("Invalid category"),
})

export const updateChecklistItemSchema = z.object({
  id: z.string().uuid(),
  isCompleted: z.boolean().optional(),
  title: z.string().min(1).optional(),
  description: z.string().optional(),
  dueDate: z.string().optional(),
  note: z.string().optional(),
})

export type CreateChecklistItemInput = z.infer<typeof createChecklistItemSchema>
export type UpdateChecklistItemInput = z.infer<typeof updateChecklistItemSchema>
