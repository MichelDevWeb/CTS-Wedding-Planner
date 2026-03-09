import { useState } from "react"
import {
  CalendarDays,
  Clock,
  MapPin,
  Share2,
  Heart,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { RSVPForm } from "@/components/invitations/rsvp/rsvp-form"
import { ShareDialog } from "@/components/invitations/sharing/share-dialog"

type InvitationData = Record<string, unknown>

type PublicInvitationClientProps = {
  invitation: InvitationData
}

export const PublicInvitationClient = ({
  invitation,
}: PublicInvitationClientProps) => {
  const [showRSVP, setShowRSVP] = useState(false)
  const [showShare, setShowShare] = useState(false)

  const canvasJson = invitation.canvas_json as Record<string, unknown>
  const coupleNames = (canvasJson?.coupleNames as string) ?? "Partner & Partner"
  const weddingDate = (canvasJson?.weddingDate as string) ?? ""
  const venue = (canvasJson?.venue as string) ?? ""
  const message =
    (canvasJson?.message as string) ??
    "We joyfully invite you to celebrate our wedding"
  const time = (canvasJson?.time as string) ?? ""
  const dressCode = (canvasJson?.dressCode as string) ?? ""
  const rsvpDeadline = (canvasJson?.rsvpDeadline as string) ?? ""
  const backgroundColor = (canvasJson?.backgroundColor as string) ?? "#faf5f0"
  const primaryColor = (canvasJson?.primaryColor as string) ?? "#44403c"
  const accentColor = (canvasJson?.accentColor as string) ?? "#b45309"

  return (
    <>
      <div
        className="flex min-h-screen flex-col items-center justify-center px-4 py-12"
        style={{ backgroundColor }}
      >
        <div className="w-full max-w-lg text-center">
          <div
            className="text-xs uppercase tracking-[0.3em]"
            style={{ color: accentColor }}
          >
            Together with their families
          </div>

          <div
            className="mx-auto my-6 h-px w-20"
            style={{ backgroundColor: accentColor }}
          />

          <h1
            className="font-serif text-4xl font-bold leading-tight sm:text-5xl"
            style={{ color: primaryColor }}
          >
            {coupleNames}
          </h1>

          <div
            className="mx-auto my-6 h-px w-20"
            style={{ backgroundColor: accentColor }}
          />

          <p className="text-base leading-relaxed" style={{ color: primaryColor }}>
            {message}
          </p>

          <div className="mt-10 space-y-4">
            {weddingDate && (
              <div className="flex items-center justify-center gap-2">
                <CalendarDays
                  className="size-4"
                  style={{ color: accentColor }}
                  aria-hidden="true"
                />
                <span
                  className="text-lg font-medium"
                  style={{ color: primaryColor }}
                >
                  {weddingDate}
                </span>
              </div>
            )}

            {time && (
              <div className="flex items-center justify-center gap-2">
                <Clock
                  className="size-4"
                  style={{ color: accentColor }}
                  aria-hidden="true"
                />
                <span className="text-base" style={{ color: primaryColor }}>
                  {time}
                </span>
              </div>
            )}

            {venue && (
              <div className="flex items-center justify-center gap-2">
                <MapPin
                  className="size-4"
                  style={{ color: accentColor }}
                  aria-hidden="true"
                />
                <span className="text-base" style={{ color: primaryColor }}>
                  {venue}
                </span>
              </div>
            )}
          </div>

          {dressCode && (
            <div className="mt-8">
              <p
                className="text-xs uppercase tracking-widest"
                style={{ color: accentColor }}
              >
                Dress Code
              </p>
              <p className="mt-1 text-sm" style={{ color: primaryColor }}>
                {dressCode}
              </p>
            </div>
          )}

          {rsvpDeadline && (
            <div className="mt-4">
              <p
                className="text-xs uppercase tracking-widest"
                style={{ color: accentColor }}
              >
                Kindly RSVP by
              </p>
              <p className="mt-1 text-sm" style={{ color: primaryColor }}>
                {rsvpDeadline}
              </p>
            </div>
          )}

          <div className="mt-12 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button
              onClick={() => setShowRSVP(true)}
              className="w-full bg-amber-600 hover:bg-amber-700 sm:w-auto"
              size="lg"
              aria-label="RSVP to this invitation"
            >
              <Heart className="size-4" aria-hidden="true" />
              RSVP Now
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowShare(true)}
              className="w-full sm:w-auto"
              size="lg"
              aria-label="Share this invitation"
            >
              <Share2 className="size-4" aria-hidden="true" />
              Share
            </Button>
          </div>

          <div className="mt-16">
            <Heart
              className="mx-auto size-5"
              style={{ color: accentColor }}
              aria-hidden="true"
            />
            <p
              className="mt-2 text-xs"
              style={{ color: `${primaryColor}80` }}
            >
              Made with love using CTS Wedding
            </p>
          </div>
        </div>
      </div>

      <Dialog open={showRSVP} onOpenChange={setShowRSVP}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>RSVP</DialogTitle>
          </DialogHeader>
          <RSVPForm invitationId={invitation.id as string} />
        </DialogContent>
      </Dialog>

      <ShareDialog
        open={showShare}
        onOpenChange={setShowShare}
        slug={invitation.slug as string}
        title={invitation.title as string}
      />
    </>
  )
}
