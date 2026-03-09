import { cn } from "@/lib/utils"

const CATEGORIES = [
  "all",
  "classic",
  "floral",
  "minimalist",
  "modern",
  "vietnamese",
  "destination",
  "bohemian",
] as const

type TemplateFilterProps = {
  activeCategory: string
  onCategoryChange: (category: string) => void
}

export const TemplateFilter = ({
  activeCategory,
  onCategoryChange,
}: TemplateFilterProps) => {
  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Template categories">
      {CATEGORIES.map((category) => {
        const isActive = activeCategory === category

        const handleClick = () => {
          onCategoryChange(category)
        }

        const handleKeyDown = (e: React.KeyboardEvent) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            handleClick()
          }
        }

        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            tabIndex={0}
            onClick={handleClick}
            onKeyDown={handleKeyDown}
            aria-label={`Filter by ${category}`}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-medium capitalize transition-colors",
              isActive
                ? "bg-amber-600 text-white"
                : "bg-stone-100 text-stone-600 hover:bg-stone-200"
            )}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}
