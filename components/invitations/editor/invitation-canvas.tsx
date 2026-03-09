import { Monitor, Smartphone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useInvitationStore } from "@/stores/invitation-store"
import { cn } from "@/lib/utils"

export const InvitationCanvas = () => {
  const {
    canvasJson,
    updateCanvasField,
    previewMode,
    setPreviewMode,
  } = useInvitationStore()

  const coupleNames = (canvasJson.coupleNames as string) ?? "Partner & Partner"
  const weddingDate = (canvasJson.weddingDate as string) ?? ""
  const venue = (canvasJson.venue as string) ?? ""
  const message =
    (canvasJson.message as string) ??
    "We joyfully invite you to celebrate our wedding"
  const time = (canvasJson.time as string) ?? ""
  const backgroundColor =
    (canvasJson.backgroundColor as string) ?? "#faf5f0"
  const primaryColor = (canvasJson.primaryColor as string) ?? "#44403c"
  const accentColor = (canvasJson.accentColor as string) ?? "#b45309"

  return (
    <div className="flex flex-1 flex-col items-center gap-4 overflow-y-auto p-4 lg:p-8">
      <div className="flex items-center gap-2">
        <Button
          variant={previewMode === "desktop" ? "default" : "outline"}
          size="sm"
          onClick={() => setPreviewMode("desktop")}
          aria-label="Desktop preview"
          className={cn(
            previewMode === "desktop" && "bg-amber-600 hover:bg-amber-700"
          )}
        >
          <Monitor className="size-4" aria-hidden="true" />
          <span className="hidden sm:inline">Desktop</span>
        </Button>
        <Button
          variant={previewMode === "mobile" ? "default" : "outline"}
          size="sm"
          onClick={() => setPreviewMode("mobile")}
          aria-label="Mobile preview"
          className={cn(
            previewMode === "mobile" && "bg-amber-600 hover:bg-amber-700"
          )}
        >
          <Smartphone className="size-4" aria-hidden="true" />
          <span className="hidden sm:inline">Mobile</span>
        </Button>
      </div>

      <div
        className={cn(
          "relative rounded-xl border border-stone-200 shadow-lg transition-all",
          previewMode === "desktop" ? "w-full max-w-2xl" : "w-full max-w-sm"
        )}
        style={{ backgroundColor }}
      >
        <div className="flex flex-col items-center px-8 py-16 text-center">
          <div
            className="mb-2 text-xs uppercase tracking-[0.3em]"
            style={{ color: accentColor }}
          >
            Together with their families
          </div>

          <div className="my-6 h-px w-16" style={{ backgroundColor: accentColor }} />

          <div className="w-full max-w-md">
            <Input
              value={coupleNames}
              onChange={(e) => updateCanvasField("coupleNames", e.target.value)}
              className="border-none bg-transparent text-center font-serif text-3xl font-bold shadow-none focus-visible:ring-1 focus-visible:ring-amber-300 lg:text-4xl"
              style={{ color: primaryColor }}
              aria-label="Couple names"
              placeholder="Partner & Partner"
            />
          </div>

          <div className="my-6 h-px w-16" style={{ backgroundColor: accentColor }} />

          <div className="w-full max-w-xs">
            <Input
              value={message}
              onChange={(e) => updateCanvasField("message", e.target.value)}
              className="border-none bg-transparent text-center text-sm shadow-none focus-visible:ring-1 focus-visible:ring-amber-300"
              style={{ color: primaryColor }}
              aria-label="Invitation message"
              placeholder="We joyfully invite you to celebrate our wedding"
            />
          </div>

          <div className="mt-10 space-y-4">
            <div>
              <p
                className="mb-1 text-[10px] uppercase tracking-widest"
                style={{ color: accentColor }}
              >
                Date
              </p>
              <Input
                value={weddingDate}
                onChange={(e) =>
                  updateCanvasField("weddingDate", e.target.value)
                }
                className="border-none bg-transparent text-center text-lg font-medium shadow-none focus-visible:ring-1 focus-visible:ring-amber-300"
                style={{ color: primaryColor }}
                aria-label="Wedding date"
                placeholder="January 1, 2027"
              />
            </div>

            {time !== undefined && (
              <div>
                <p
                  className="mb-1 text-[10px] uppercase tracking-widest"
                  style={{ color: accentColor }}
                >
                  Time
                </p>
                <Input
                  value={time}
                  onChange={(e) => updateCanvasField("time", e.target.value)}
                  className="border-none bg-transparent text-center text-lg font-medium shadow-none focus-visible:ring-1 focus-visible:ring-amber-300"
                  style={{ color: primaryColor }}
                  aria-label="Wedding time"
                  placeholder="5:00 PM"
                />
              </div>
            )}

            <div>
              <p
                className="mb-1 text-[10px] uppercase tracking-widest"
                style={{ color: accentColor }}
              >
                Venue
              </p>
              <Input
                value={venue}
                onChange={(e) => updateCanvasField("venue", e.target.value)}
                className="border-none bg-transparent text-center text-lg font-medium shadow-none focus-visible:ring-1 focus-visible:ring-amber-300"
                style={{ color: primaryColor }}
                aria-label="Wedding venue"
                placeholder="The Grand Ballroom"
              />
            </div>
          </div>

          <div
            className="mt-10 text-[10px] uppercase tracking-widest"
            style={{ color: accentColor }}
          >
            Please RSVP by the date shown
          </div>
        </div>

        <div className="absolute top-3 right-3 rounded bg-stone-800/60 px-2 py-1 text-[10px] text-white">
          Canvas Preview
        </div>
      </div>
    </div>
  )
}
