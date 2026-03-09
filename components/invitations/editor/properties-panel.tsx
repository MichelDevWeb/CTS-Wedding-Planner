import { Palette, Settings2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { useInvitationStore } from "@/stores/invitation-store"

const FONT_FAMILIES = [
  { value: "serif", label: "Serif (Classic)" },
  { value: "sans-serif", label: "Sans-serif (Modern)" },
  { value: "Georgia, serif", label: "Georgia" },
  { value: "Playfair Display, serif", label: "Playfair Display" },
  { value: "Cormorant Garamond, serif", label: "Cormorant Garamond" },
  { value: "Great Vibes, cursive", label: "Great Vibes" },
  { value: "Lora, serif", label: "Lora" },
  { value: "Montserrat, sans-serif", label: "Montserrat" },
]

export const PropertiesPanel = () => {
  const { canvasJson, updateCanvasField, selectedElement } =
    useInvitationStore()

  const backgroundColor =
    (canvasJson.backgroundColor as string) ?? "#faf5f0"
  const primaryColor = (canvasJson.primaryColor as string) ?? "#44403c"
  const accentColor = (canvasJson.accentColor as string) ?? "#b45309"
  const fontFamily = (canvasJson.fontFamily as string) ?? "serif"

  return (
    <aside
      className="flex w-72 flex-col overflow-y-auto border-l border-stone-200 bg-white"
      aria-label="Properties panel"
    >
      <div className="border-b border-stone-200 px-4 py-3">
        <h2 className="text-sm font-semibold text-stone-800">Properties</h2>
      </div>

      <div className="flex-1 space-y-1 p-4">
        {selectedElement ? (
          <section>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-stone-500">
              Selected: {selectedElement.type}
            </h3>

            {selectedElement.type === "text" && (
              <div className="space-y-3">
                <div>
                  <Label className="mb-1 text-xs text-stone-600">Content</Label>
                  <Input
                    value={selectedElement.content ?? ""}
                    className="h-8 text-xs"
                    aria-label="Element content"
                    readOnly
                  />
                </div>
                <div>
                  <Label className="mb-1 text-xs text-stone-600">
                    Font Size
                  </Label>
                  <Input
                    type="number"
                    value={selectedElement.fontSize ?? 16}
                    className="h-8 text-xs"
                    aria-label="Font size"
                    readOnly
                  />
                </div>
                <div>
                  <Label className="mb-1 text-xs text-stone-600">Color</Label>
                  <Input
                    type="color"
                    value={selectedElement.color ?? "#000000"}
                    className="h-8 w-full cursor-pointer"
                    aria-label="Element color"
                    readOnly
                  />
                </div>
              </div>
            )}
          </section>
        ) : (
          <>
            <section>
              <div className="mb-3 flex items-center gap-2">
                <Settings2
                  className="size-4 text-amber-600"
                  aria-hidden="true"
                />
                <h3 className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                  Typography
                </h3>
              </div>

              <div className="space-y-3">
                <div>
                  <Label
                    htmlFor="font-family"
                    className="mb-1 text-xs text-stone-600"
                  >
                    Font Family
                  </Label>
                  <Select
                    value={fontFamily}
                    onValueChange={(value) =>
                      updateCanvasField("fontFamily", value)
                    }
                  >
                    <SelectTrigger
                      id="font-family"
                      className="h-8 text-xs"
                      aria-label="Font family"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {FONT_FAMILIES.map((font) => (
                        <SelectItem
                          key={font.value}
                          value={font.value}
                          className="text-xs"
                        >
                          {font.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </section>

            <Separator className="my-4" />

            <section>
              <div className="mb-3 flex items-center gap-2">
                <Palette
                  className="size-4 text-amber-600"
                  aria-hidden="true"
                />
                <h3 className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                  Colors
                </h3>
              </div>

              <div className="space-y-3">
                <div>
                  <Label
                    htmlFor="bg-color"
                    className="mb-1 text-xs text-stone-600"
                  >
                    Background
                  </Label>
                  <div className="flex items-center gap-2">
                    <input
                      id="bg-color"
                      type="color"
                      value={backgroundColor}
                      onChange={(e) =>
                        updateCanvasField("backgroundColor", e.target.value)
                      }
                      className="size-8 cursor-pointer rounded border border-stone-200"
                      aria-label="Background color"
                    />
                    <Input
                      value={backgroundColor}
                      onChange={(e) =>
                        updateCanvasField("backgroundColor", e.target.value)
                      }
                      className="h-8 flex-1 text-xs"
                      aria-label="Background color hex"
                    />
                  </div>
                </div>

                <div>
                  <Label
                    htmlFor="primary-color"
                    className="mb-1 text-xs text-stone-600"
                  >
                    Text Color
                  </Label>
                  <div className="flex items-center gap-2">
                    <input
                      id="primary-color"
                      type="color"
                      value={primaryColor}
                      onChange={(e) =>
                        updateCanvasField("primaryColor", e.target.value)
                      }
                      className="size-8 cursor-pointer rounded border border-stone-200"
                      aria-label="Primary color"
                    />
                    <Input
                      value={primaryColor}
                      onChange={(e) =>
                        updateCanvasField("primaryColor", e.target.value)
                      }
                      className="h-8 flex-1 text-xs"
                      aria-label="Primary color hex"
                    />
                  </div>
                </div>

                <div>
                  <Label
                    htmlFor="accent-color"
                    className="mb-1 text-xs text-stone-600"
                  >
                    Accent Color
                  </Label>
                  <div className="flex items-center gap-2">
                    <input
                      id="accent-color"
                      type="color"
                      value={accentColor}
                      onChange={(e) =>
                        updateCanvasField("accentColor", e.target.value)
                      }
                      className="size-8 cursor-pointer rounded border border-stone-200"
                      aria-label="Accent color"
                    />
                    <Input
                      value={accentColor}
                      onChange={(e) =>
                        updateCanvasField("accentColor", e.target.value)
                      }
                      className="h-8 flex-1 text-xs"
                      aria-label="Accent color hex"
                    />
                  </div>
                </div>
              </div>
            </section>

            <Separator className="my-4" />

            <section>
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-stone-500">
                Preview
              </h3>
              <div
                className="rounded-lg border border-stone-200 p-4 text-center"
                style={{
                  backgroundColor,
                  fontFamily,
                }}
              >
                <p
                  className="text-[10px] uppercase tracking-widest"
                  style={{ color: accentColor }}
                >
                  Together with their families
                </p>
                <p
                  className="mt-1 text-sm font-semibold"
                  style={{ color: primaryColor }}
                >
                  A & B
                </p>
              </div>
            </section>
          </>
        )}
      </div>
    </aside>
  )
}
