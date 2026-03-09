import { useState } from "react"
import {
  Check,
  Copy,
  Facebook,
  Link2,
  Mail,
  MessageCircle,
  QrCode,
} from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"

type ShareDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  slug: string
  title: string
}

export const ShareDialog = ({
  open,
  onOpenChange,
  slug,
  title,
}: ShareDialogProps) => {
  const [copied, setCopied] = useState(false)

  const invitationUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/invite/${slug}`
      : `/invite/${slug}`

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(invitationUrl)
      setCopied(true)
      toast.success("Link copied to clipboard")
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error("Failed to copy link")
    }
  }

  const handleShareFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(invitationUrl)}`
    window.open(url, "_blank", "noopener,noreferrer")
  }

  const handleShareWhatsApp = () => {
    const text = `You're invited! ${title} - ${invitationUrl}`
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`
    window.open(url, "_blank", "noopener,noreferrer")
  }

  const handleShareEmail = () => {
    const subject = encodeURIComponent(`You're Invited: ${title}`)
    const body = encodeURIComponent(
      `You're invited to our wedding!\n\nView our invitation here: ${invitationUrl}\n\nWe hope to see you there!`
    )
    window.open(`mailto:?subject=${subject}&body=${body}`)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Share Invitation</DialogTitle>
          <DialogDescription>
            Share your wedding invitation with family and friends.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <p className="mb-2 text-sm font-medium text-stone-700">
              Invitation Link
            </p>
            <div className="flex gap-2">
              <Input
                value={invitationUrl}
                readOnly
                className="text-xs"
                aria-label="Invitation URL"
              />
              <Button
                variant="outline"
                size="icon"
                onClick={handleCopyLink}
                aria-label="Copy link"
              >
                {copied ? (
                  <Check className="size-4 text-emerald-600" aria-hidden="true" />
                ) : (
                  <Copy className="size-4" aria-hidden="true" />
                )}
              </Button>
            </div>
          </div>

          <Separator />

          <div>
            <p className="mb-3 text-sm font-medium text-stone-700">
              Share via
            </p>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                onClick={handleShareFacebook}
                aria-label="Share on Facebook"
                className="justify-start gap-2"
              >
                <Facebook className="size-4 text-blue-600" aria-hidden="true" />
                Facebook
              </Button>
              <Button
                variant="outline"
                onClick={handleShareWhatsApp}
                aria-label="Share on WhatsApp"
                className="justify-start gap-2"
              >
                <MessageCircle
                  className="size-4 text-green-600"
                  aria-hidden="true"
                />
                WhatsApp
              </Button>
              <Button
                variant="outline"
                onClick={handleCopyLink}
                aria-label="Copy link"
                className="justify-start gap-2"
              >
                <Link2 className="size-4 text-stone-600" aria-hidden="true" />
                Copy Link
              </Button>
              <Button
                variant="outline"
                onClick={handleShareEmail}
                aria-label="Send via email"
                className="justify-start gap-2"
              >
                <Mail className="size-4 text-amber-600" aria-hidden="true" />
                Email
              </Button>
            </div>
          </div>

          <Separator />

          <div>
            <p className="mb-3 text-sm font-medium text-stone-700">QR Code</p>
            <div className="flex flex-col items-center rounded-lg border border-stone-200 bg-stone-50 p-6">
              <div className="flex size-32 items-center justify-center rounded-lg bg-white shadow-sm">
                <QrCode className="size-20 text-stone-800" aria-hidden="true" />
              </div>
              <p className="mt-3 text-xs text-stone-500">
                QR code generation coming soon
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
