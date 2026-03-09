import { z } from "zod"

export const createGuestSchema = z.object({
  name: z.string().min(1, "Guest name is required"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  phone: z.string().optional(),
  groupTag: z.enum(["family", "friend", "colleague", "other"]).optional(),
  plusOne: z.boolean().optional(),
  dietary: z.string().optional(),
  note: z.string().optional(),
})

export const updateGuestSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).optional(),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().optional(),
  groupTag: z.enum(["family", "friend", "colleague", "other"]).optional(),
  plusOne: z.boolean().optional(),
  dietary: z.string().optional(),
  rsvpStatus: z.enum(["pending", "confirmed", "declined"]).optional(),
  tableId: z.string().uuid().optional().nullable(),
  note: z.string().optional(),
})

export const rsvpSchema = z.object({
  invitationId: z.string().uuid(),
  guestName: z.string().min(1, "Name is required"),
  attending: z.boolean(),
  plusOne: z.boolean().optional(),
  dietary: z.string().optional(),
  message: z.string().optional(),
})

export type CreateGuestInput = z.infer<typeof createGuestSchema>
export type UpdateGuestInput = z.infer<typeof updateGuestSchema>
export type RSVPInput = z.infer<typeof rsvpSchema>
