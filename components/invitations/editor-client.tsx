import { useEffect, useRef, useState, useCallback } from "react"
import { PanelLeftClose, PanelRightClose, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Toolbar } from "@/components/invitations/editor/toolbar"
import { ElementPanel } from "@/components/invitations/editor/element-panel"
import { InvitationCanvas } from "@/components/invitations/editor/invitation-canvas"
import { PropertiesPanel } from "@/components/invitations/editor/properties-panel"
import { ShareDialog } from "@/components/invitations/sharing/share-dialog"
import { RSVPList } from "@/components/invitations/rsvp/rsvp-list"
import { useInvitationStore } from "@/stores/invitation-store"
import { getRSVPResponses } from "@/src/lib/api/invitations"
import { cn } from "@/lib/utils"

type InvitationData = Record<string, unknown>

type EditorClientProps = {
  invitation: InvitationData
}

export const EditorClient = ({ invitation }: EditorClientProps) => {
  const autoSaveRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const [showPreview, setShowPreview] = useState(false)
  const [showShare, setShowShare] = useState(false)
  const [showRSVP, setShowRSVP] = useState(false)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [rsvpResponses, setRsvpResponses] = useState<any[]>([])
  const [leftPanelOpen, setLeftPanelOpen] = useState(true)
  const [rightPanelOpen, setRightPanelOpen] = useState(true)

  const {
    loadInvitation,
    saveInvitation,
    isDirty,
    status,
    canvasJson,
    reset,
  } = useInvitationStore()

  useEffect(() => {
    loadInvitation({
      id: invitation.id as string,
      title: invitation.title as string,
      canvasJson: invitation.canvas_json as Record<string, unknown>,
      status: invitation.status as "draft" | "published",
    })

    return () => {
      reset()
    }
  }, [invitation.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const autoSave = useCallback(async () => {
    const store = useInvitationStore.getState()
    if (store.isDirty && !store.isSaving) {
      try {
        await store.saveInvitation()
      } catch {
        // Silent fail for auto-save
      }
    }
  }, [])

  useEffect(() => {
    autoSaveRef.current = setInterval(autoSave, 30000)
    return () => {
      if (autoSaveRef.current) {
        clearInterval(autoSaveRef.current)
      }
    }
  }, [autoSave])

  const handlePreview = () => {
    if (status === "published") {
      window.open(`/invite/${invitation.slug}`, "_blank")
    } else {
      setShowPreview(true)
    }
  }

  const handleOpenRSVP = async () => {
    try {
      const responses = await getRSVPResponses(invitation.id as string)
      setRsvpResponses(responses)
      setShowRSVP(true)
    } catch {
      setShowRSVP(true)
    }
  }

  const backgroundColor =
    (canvasJson.backgroundColor as string) ?? "#faf5f0"
  const primaryColor = (canvasJson.primaryColor as string) ?? "#44403c"
  const accentColor = (canvasJson.accentColor as string) ?? "#b45309"

  return (
    <div className="flex h-screen flex-col">
      <Toolbar onPreview={handlePreview} />

      <div className="flex flex-1 overflow-hidden">
        <div className="flex items-start border-r border-stone-200 bg-white lg:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLeftPanelOpen(!leftPanelOpen)}
            aria-label="Toggle element panel"
            className="m-1"
          >
            <PanelLeftClose className="size-4" aria-hidden="true" />
          </Button>
        </div>

        <div
          className={cn(
            "hidden lg:block",
            leftPanelOpen ? "lg:block" : "lg:hidden"
          )}
        >
          <ElementPanel />
        </div>

        <div className="flex flex-1 flex-col bg-stone-100">
          <div className="flex items-center justify-between border-b border-stone-200 bg-white px-4 py-1.5">
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setLeftPanelOpen(!leftPanelOpen)}
                className="hidden lg:flex"
                aria-label="Toggle element panel"
              >
                <PanelLeftClose className="size-4" aria-hidden="true" />
              </Button>
            </div>

            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleOpenRSVP}
                aria-label="View RSVP responses"
              >
                <MessageSquare className="size-4" aria-hidden="true" />
                <span className="hidden sm:inline">RSVPs</span>
              </Button>

              {status === "published" && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowShare(true)}
                  aria-label="Share invitation"
                >
                  Share
                </Button>
              )}

              <Button
                variant="ghost"
                size="sm"
                onClick={() => setRightPanelOpen(!rightPanelOpen)}
                className="hidden lg:flex"
                aria-label="Toggle properties panel"
              >
                <PanelRightClose className="size-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <InvitationCanvas />
        </div>

        <div
          className={cn(
            "hidden lg:block",
            rightPanelOpen ? "lg:block" : "lg:hidden"
          )}
        >
          <PropertiesPanel />
        </div>
      </div>

      <Dialog open={showPreview} onOpenChange={setShowPreview}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Invitation Preview</DialogTitle>
          </DialogHeader>
          <div
            className="mx-auto w-full max-w-lg rounded-xl p-8 text-center"
            style={{ backgroundColor }}
          >
            <p
              className="text-xs uppercase tracking-[0.3em]"
              style={{ color: accentColor }}
            >
              Together with their families
            </p>
            <div
              className="my-4 mx-auto h-px w-16"
              style={{ backgroundColor: accentColor }}
            />
            <p
              className="font-serif text-2xl font-bold"
              style={{ color: primaryColor }}
            >
              {(canvasJson.coupleNames as string) ?? "Partner & Partner"}
            </p>
            <div
              className="my-4 mx-auto h-px w-16"
              style={{ backgroundColor: accentColor }}
            />
            <p className="text-sm" style={{ color: primaryColor }}>
              {(canvasJson.message as string) ??
                "We joyfully invite you to celebrate our wedding"}
            </p>
            <div className="mt-6 space-y-2">
              {(canvasJson.weddingDate as string) && (
                <p
                  className="text-lg font-medium"
                  style={{ color: primaryColor }}
                >
                  {canvasJson.weddingDate as string}
                </p>
              )}
              {(canvasJson.time as string) && (
                <p className="text-sm" style={{ color: primaryColor }}>
                  {canvasJson.time as string}
                </p>
              )}
              {(canvasJson.venue as string) && (
                <p className="text-sm" style={{ color: primaryColor }}>
                  {canvasJson.venue as string}
                </p>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <ShareDialog
        open={showShare}
        onOpenChange={setShowShare}
        slug={invitation.slug as string}
        title={invitation.title as string}
      />

      <Dialog open={showRSVP} onOpenChange={setShowRSVP}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle>RSVP Responses</DialogTitle>
          </DialogHeader>
          <RSVPList responses={rsvpResponses} />
        </DialogContent>
      </Dialog>
    </div>
  )
}
