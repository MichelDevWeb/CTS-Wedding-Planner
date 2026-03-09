import { create } from "zustand"
import { updateInvitation } from "@/src/lib/api/invitations"

type CanvasJson = {
  coupleNames?: string
  weddingDate?: string
  venue?: string
  message?: string
  time?: string
  dressCode?: string
  rsvpDeadline?: string
  backgroundColor?: string
  fontFamily?: string
  primaryColor?: string
  accentColor?: string
  [key: string]: unknown
}

type SelectedElement = {
  type: "text" | "image" | "decoration"
  id: string
  content?: string
  fontFamily?: string
  fontSize?: number
  color?: string
  alignment?: "left" | "center" | "right"
  width?: number
  height?: number
  x?: number
  y?: number
} | null

type InvitationStoreState = {
  invitationId: string | null
  title: string
  canvasJson: CanvasJson
  status: "draft" | "published"
  isDirty: boolean
  isSaving: boolean
  lastSaved: Date | null
  selectedElement: SelectedElement
  previewMode: "desktop" | "mobile"
}

type InvitationStoreActions = {
  setTitle: (title: string) => void
  setCanvasJson: (canvasJson: CanvasJson) => void
  updateCanvasField: (field: string, value: unknown) => void
  setStatus: (status: "draft" | "published") => void
  markDirty: () => void
  markSaved: () => void
  setSelectedElement: (element: SelectedElement) => void
  setPreviewMode: (mode: "desktop" | "mobile") => void
  loadInvitation: (data: {
    id: string
    title: string
    canvasJson: CanvasJson
    status: "draft" | "published"
  }) => void
  saveInvitation: () => Promise<void>
  reset: () => void
}

const initialState: InvitationStoreState = {
  invitationId: null,
  title: "",
  canvasJson: {},
  status: "draft",
  isDirty: false,
  isSaving: false,
  lastSaved: null,
  selectedElement: null,
  previewMode: "desktop",
}

export const useInvitationStore = create<
  InvitationStoreState & InvitationStoreActions
>()((set, get) => ({
  ...initialState,

  setTitle: (title) => set({ title, isDirty: true }),

  setCanvasJson: (canvasJson) => set({ canvasJson, isDirty: true }),

  updateCanvasField: (field, value) =>
    set((state) => ({
      canvasJson: { ...state.canvasJson, [field]: value },
      isDirty: true,
    })),

  setStatus: (status) => set({ status }),

  markDirty: () => set({ isDirty: true }),

  markSaved: () => set({ isDirty: false, lastSaved: new Date() }),

  setSelectedElement: (element) => set({ selectedElement: element }),

  setPreviewMode: (mode) => set({ previewMode: mode }),

  loadInvitation: (data) =>
    set({
      invitationId: data.id,
      title: data.title,
      canvasJson: data.canvasJson as CanvasJson,
      status: data.status,
      isDirty: false,
      lastSaved: new Date(),
      selectedElement: null,
    }),

  saveInvitation: async () => {
    const { invitationId, title, canvasJson, isDirty, isSaving } = get()
    if (!invitationId || !isDirty || isSaving) return

    set({ isSaving: true })

    try {
      await updateInvitation(invitationId, {
        title,
        canvas_json: canvasJson,
      })
      set({ isDirty: false, isSaving: false, lastSaved: new Date() })
    } catch (error) {
      set({ isSaving: false })
      throw error
    }
  },

  reset: () => set(initialState),
}))
