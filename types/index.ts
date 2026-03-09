export type ActionResponse<T = void> = {
  success: boolean
  data?: T
  error?: string
}

export type WeddingStyle =
  | "classic"
  | "rustic"
  | "modern"
  | "garden"
  | "beach"
  | "destination"
  | "minimalist"
  | "bohemian"
  | "traditional_vietnamese"

export type RsvpStatus = "pending" | "confirmed" | "declined"

export type PaymentStatus = "unpaid" | "deposit_paid" | "fully_paid"

export type ContractStatus = "none" | "pending" | "signed" | "completed"

export type GuestGroup = "family" | "friend" | "colleague" | "other"
