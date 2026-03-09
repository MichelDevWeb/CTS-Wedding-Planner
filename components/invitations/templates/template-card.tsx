import { Lock } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type InvitationTemplate = {
  id: string
  name: string
  category: string
  thumbnailUrl: string | null
  canvasJson: unknown
  isPremium: boolean
  sortOrder: number
  createdAt: string
}

const CATEGORY_GRADIENTS: Record<string, string> = {
  classic: "from-amber-100 to-stone-200",
  floral: "from-pink-100 to-rose-200",
  minimalist: "from-stone-100 to-gray-200",
  modern: "from-slate-200 to-zinc-300",
  vietnamese: "from-red-100 to-amber-200",
  destination: "from-sky-100 to-blue-200",
  bohemian: "from-orange-100 to-amber-200",
}

type TemplateCardProps = {
  template: InvitationTemplate
  onSelect: (template: InvitationTemplate) => void
}

export const TemplateCard = ({ template, onSelect }: TemplateCardProps) => {
  const gradient =
    CATEGORY_GRADIENTS[template.category] ?? "from-stone-100 to-stone-200"

  const handleClick = () => {
    if (template.isPremium) return
    onSelect(template)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      handleClick()
    }
  }

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`${template.name} template${template.isPremium ? " (premium)" : ""}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={cn(
        "group relative cursor-pointer overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5",
        template.isPremium && "cursor-not-allowed opacity-80"
      )}
    >
      <div
        className={cn(
          "relative aspect-3/4 bg-linear-to-br",
          gradient
        )}
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
          <p className="font-serif text-xs uppercase tracking-widest text-stone-400">
            Together with their families
          </p>
          <p className="mt-3 font-serif text-lg font-semibold text-stone-700">
            Partner & Partner
          </p>
          <div className="my-2 h-px w-12 bg-stone-300" />
          <p className="font-serif text-xs text-stone-500">
            Request your presence
          </p>
        </div>

        {template.isPremium && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
            <div className="flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-stone-700">
              <Lock className="size-3.5" aria-hidden="true" />
              Premium
            </div>
          </div>
        )}

        <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all group-hover:bg-black/10 group-hover:opacity-100">
          {!template.isPremium && (
            <span className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-stone-800 shadow-lg">
              Use Template
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between p-3">
        <p className="text-sm font-medium text-stone-800">{template.name}</p>
        <Badge
          variant="secondary"
          className="bg-stone-100 text-stone-600 capitalize text-[10px]"
        >
          {template.category}
        </Badge>
      </div>
    </div>
  )
}
