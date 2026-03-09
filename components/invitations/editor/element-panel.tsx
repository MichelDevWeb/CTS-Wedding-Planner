import {
  Type,
  ImageIcon,
  Sparkles,
  CalendarDays,
  Clock,
  MapPin,
  Shirt,
  Users,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { useInvitationStore } from "@/stores/invitation-store"

const DECORATIVE_ELEMENTS = [
  { id: "divider", label: "Divider Line" },
  { id: "floral-top", label: "Floral Top" },
  { id: "floral-bottom", label: "Floral Bottom" },
  { id: "heart", label: "Heart" },
  { id: "monogram", label: "Monogram" },
]

export const ElementPanel = () => {
  const { canvasJson, updateCanvasField } = useInvitationStore()

  return (
    <aside
      className="flex w-72 flex-col overflow-y-auto border-r border-stone-200 bg-white"
      aria-label="Element panel"
    >
      <div className="border-b border-stone-200 px-4 py-3">
        <h2 className="text-sm font-semibold text-stone-800">Elements</h2>
      </div>

      <div className="flex-1 space-y-1 p-4">
        <section>
          <div className="mb-3 flex items-center gap-2">
            <CalendarDays className="size-4 text-amber-600" aria-hidden="true" />
            <h3 className="text-xs font-semibold uppercase tracking-wide text-stone-500">
              Event Details
            </h3>
          </div>

          <div className="space-y-3">
            <div>
              <Label
                htmlFor="couple-names"
                className="mb-1 text-xs text-stone-600"
              >
                <Users className="mr-1 inline size-3" aria-hidden="true" />
                Couple Names
              </Label>
              <Input
                id="couple-names"
                value={(canvasJson.coupleNames as string) ?? ""}
                onChange={(e) =>
                  updateCanvasField("coupleNames", e.target.value)
                }
                placeholder="An & Binh"
                className="h-8 text-xs"
                aria-label="Couple names"
              />
            </div>

            <div>
              <Label
                htmlFor="wedding-date"
                className="mb-1 text-xs text-stone-600"
              >
                <CalendarDays className="mr-1 inline size-3" aria-hidden="true" />
                Date
              </Label>
              <Input
                id="wedding-date"
                value={(canvasJson.weddingDate as string) ?? ""}
                onChange={(e) =>
                  updateCanvasField("weddingDate", e.target.value)
                }
                placeholder="January 1, 2027"
                className="h-8 text-xs"
                aria-label="Wedding date"
              />
            </div>

            <div>
              <Label
                htmlFor="wedding-time"
                className="mb-1 text-xs text-stone-600"
              >
                <Clock className="mr-1 inline size-3" aria-hidden="true" />
                Time
              </Label>
              <Input
                id="wedding-time"
                value={(canvasJson.time as string) ?? ""}
                onChange={(e) => updateCanvasField("time", e.target.value)}
                placeholder="5:00 PM"
                className="h-8 text-xs"
                aria-label="Wedding time"
              />
            </div>

            <div>
              <Label
                htmlFor="wedding-venue"
                className="mb-1 text-xs text-stone-600"
              >
                <MapPin className="mr-1 inline size-3" aria-hidden="true" />
                Venue
              </Label>
              <Input
                id="wedding-venue"
                value={(canvasJson.venue as string) ?? ""}
                onChange={(e) => updateCanvasField("venue", e.target.value)}
                placeholder="The Grand Ballroom"
                className="h-8 text-xs"
                aria-label="Wedding venue"
              />
            </div>

            <div>
              <Label
                htmlFor="dress-code"
                className="mb-1 text-xs text-stone-600"
              >
                <Shirt className="mr-1 inline size-3" aria-hidden="true" />
                Dress Code
              </Label>
              <Input
                id="dress-code"
                value={(canvasJson.dressCode as string) ?? ""}
                onChange={(e) =>
                  updateCanvasField("dressCode", e.target.value)
                }
                placeholder="Black Tie"
                className="h-8 text-xs"
                aria-label="Dress code"
              />
            </div>

            <div>
              <Label
                htmlFor="rsvp-deadline"
                className="mb-1 text-xs text-stone-600"
              >
                <CalendarDays className="mr-1 inline size-3" aria-hidden="true" />
                RSVP Deadline
              </Label>
              <Input
                id="rsvp-deadline"
                value={(canvasJson.rsvpDeadline as string) ?? ""}
                onChange={(e) =>
                  updateCanvasField("rsvpDeadline", e.target.value)
                }
                placeholder="December 1, 2026"
                className="h-8 text-xs"
                aria-label="RSVP deadline"
              />
            </div>
          </div>
        </section>

        <Separator className="my-4" />

        <section>
          <div className="mb-3 flex items-center gap-2">
            <Type className="size-4 text-amber-600" aria-hidden="true" />
            <h3 className="text-xs font-semibold uppercase tracking-wide text-stone-500">
              Message
            </h3>
          </div>
          <div>
            <Label
              htmlFor="invitation-message"
              className="mb-1 text-xs text-stone-600"
            >
              Invitation Message
            </Label>
            <Input
              id="invitation-message"
              value={(canvasJson.message as string) ?? ""}
              onChange={(e) => updateCanvasField("message", e.target.value)}
              placeholder="We joyfully invite you..."
              className="h-8 text-xs"
              aria-label="Invitation message"
            />
          </div>
        </section>

        <Separator className="my-4" />

        <section>
          <div className="mb-3 flex items-center gap-2">
            <ImageIcon className="size-4 text-amber-600" aria-hidden="true" />
            <h3 className="text-xs font-semibold uppercase tracking-wide text-stone-500">
              Images
            </h3>
          </div>
          <div className="rounded-lg border border-dashed border-stone-300 p-4 text-center">
            <ImageIcon
              className="mx-auto size-8 text-stone-300"
              aria-hidden="true"
            />
            <p className="mt-2 text-xs text-stone-400">
              Image uploads coming soon
            </p>
          </div>
        </section>

        <Separator className="my-4" />

        <section>
          <div className="mb-3 flex items-center gap-2">
            <Sparkles className="size-4 text-amber-600" aria-hidden="true" />
            <h3 className="text-xs font-semibold uppercase tracking-wide text-stone-500">
              Decorations
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {DECORATIVE_ELEMENTS.map((element) => (
              <button
                key={element.id}
                type="button"
                tabIndex={0}
                aria-label={`Add ${element.label}`}
                className="rounded-lg border border-stone-200 px-2 py-2 text-xs text-stone-600 transition-colors hover:border-amber-300 hover:bg-amber-50"
              >
                {element.label}
              </button>
            ))}
          </div>
        </section>
      </div>
    </aside>
  )
}
