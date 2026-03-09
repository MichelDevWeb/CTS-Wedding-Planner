import { create } from "zustand"
import type { WeddingStyle } from "@/types"

type WeddingStoreState = {
  partner1Name: string
  partner2Name: string
  weddingDate: string
  venue: string
  budgetTotal: number
  guestCountEstimate: number
  style: WeddingStyle
}

type WeddingStoreActions = {
  setPartner1Name: (name: string) => void
  setPartner2Name: (name: string) => void
  setWeddingDate: (date: string) => void
  setVenue: (venue: string) => void
  setBudgetTotal: (budget: number) => void
  setGuestCountEstimate: (count: number) => void
  setStyle: (style: WeddingStyle) => void
  reset: () => void
}

const initialState: WeddingStoreState = {
  partner1Name: "",
  partner2Name: "",
  weddingDate: "",
  venue: "",
  budgetTotal: 0,
  guestCountEstimate: 0,
  style: "classic",
}

export const useWeddingStore = create<WeddingStoreState & WeddingStoreActions>()(
  (set) => ({
    ...initialState,
    setPartner1Name: (name) => set({ partner1Name: name }),
    setPartner2Name: (name) => set({ partner2Name: name }),
    setWeddingDate: (date) => set({ weddingDate: date }),
    setVenue: (venue) => set({ venue }),
    setBudgetTotal: (budget) => set({ budgetTotal: budget }),
    setGuestCountEstimate: (count) => set({ guestCountEstimate: count }),
    setStyle: (style) => set({ style }),
    reset: () => set(initialState),
  })
)
