import { useState } from "react"
import { Link } from "react-router"
import {
  ArrowLeft,
  Check,
  CloudOff,
  Eye,
  Globe,
  Loader2,
  Save,
} from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { useInvitationStore } from "@/stores/invitation-store"
import { publishInvitation, updateInvitation } from "@/src/lib/api/invitations"

type ToolbarProps = {
  onPreview: () => void
}

export const Toolbar = ({ onPreview }: ToolbarProps) => {
  const [showPublishDialog, setShowPublishDialog] = useState(false)
  const [isPublishing, setIsPublishing] = useState(false)

  const {
    invitationId,
    title,
    setTitle,
    status,
    setStatus,
    isDirty,
    isSaving,
    lastSaved,
    saveInvitation,
  } = useInvitationStore()

  const handleSave = async () => {
    try {
      await saveInvitation()
      toast.success("Invitation saved")
    } catch {
      toast.error("Failed to save invitation")
    }
  }

  const handlePublish = async () => {
    if (!invitationId) return
    setIsPublishing(true)

    try {
      if (isDirty) {
        await saveInvitation()
      }
      await publishInvitation(invitationId)
      setStatus("published")
      toast.success("Invitation published successfully!")
      setShowPublishDialog(false)
    } catch {
      toast.error("Failed to publish invitation")
    } finally {
      setIsPublishing(false)
    }
  }

  const handleUnpublish = async () => {
    if (!invitationId) return
    setIsPublishing(true)

    try {
      await updateInvitation(invitationId, {
        status: "draft",
      })
      setStatus("draft")
      toast.success("Invitation unpublished")
    } catch {
      toast.error("Failed to unpublish invitation")
    } finally {
      setIsPublishing(false)
    }
  }

  const renderSaveStatus = () => {
    if (isSaving) {
      return (
        <span className="flex items-center gap-1.5 text-xs text-stone-500">
          <Loader2 className="size-3 animate-spin" aria-hidden="true" />
          Saving...
        </span>
      )
    }

    if (isDirty) {
      return (
        <span className="flex items-center gap-1.5 text-xs text-amber-600">
          <CloudOff className="size-3" aria-hidden="true" />
          Unsaved changes
        </span>
      )
    }

    if (lastSaved) {
      return (
        <span className="flex items-center gap-1.5 text-xs text-emerald-600">
          <Check className="size-3" aria-hidden="true" />
          Saved
        </span>
      )
    }

    return null
  }

  return (
    <>
      <header className="flex h-14 items-center justify-between border-b border-stone-200 bg-white px-4">
        <div className="flex items-center gap-3">
          <Link
            to="/invitations"
            tabIndex={0}
            aria-label="Back to invitations"
            className="flex items-center gap-1 text-sm text-stone-500 hover:text-stone-800 transition-colors"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Back</span>
          </Link>

          <div className="h-5 w-px bg-stone-200" />

          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="h-8 max-w-[200px] border-none bg-transparent text-sm font-medium shadow-none focus-visible:ring-1 focus-visible:ring-amber-300 sm:max-w-xs"
            aria-label="Invitation title"
            placeholder="Invitation Title"
          />

          <Badge
            className={
              status === "published"
                ? "bg-emerald-100 text-emerald-700"
                : "bg-stone-100 text-stone-600"
            }
          >
            {status}
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">{renderSaveStatus()}</div>

          <Button
            variant="outline"
            size="sm"
            onClick={handleSave}
            disabled={!isDirty || isSaving}
            aria-label="Save invitation"
          >
            <Save className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Save</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={onPreview}
            aria-label="Preview invitation"
          >
            <Eye className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Preview</span>
          </Button>

          {status === "draft" ? (
            <Button
              size="sm"
              onClick={() => setShowPublishDialog(true)}
              aria-label="Publish invitation"
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              <Globe className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">Publish</span>
            </Button>
          ) : (
            <Button
              size="sm"
              variant="outline"
              onClick={handleUnpublish}
              disabled={isPublishing}
              aria-label="Unpublish invitation"
            >
              <Globe className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">Unpublish</span>
            </Button>
          )}
        </div>
      </header>

      <Dialog open={showPublishDialog} onOpenChange={setShowPublishDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Publish Invitation</DialogTitle>
            <DialogDescription>
              Your invitation will be live and accessible via a shareable link.
              Guests can view it and submit their RSVP.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowPublishDialog(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={handlePublish}
              disabled={isPublishing}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              {isPublishing && (
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              )}
              Publish
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
