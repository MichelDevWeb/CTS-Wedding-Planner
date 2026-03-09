import { useTransition } from "react"
import { useNavigate } from "react-router"
import { toast } from "sonner"
import {
  Star,
  MapPin,
  Bookmark,
  BookmarkCheck,
  BadgeCheck,
  Sparkles,
} from "lucide-react"
import { saveVendor, unsaveVendor } from "@/src/lib/api/vendors"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

type VendorCardProps = {
  vendor: {
    id: string
    name: string
    description: string | null
    location: string | null
    priceRange: string | null
    imageUrl: string | null
    rating: string | null
    reviewCount: number | null
    isFeatured: boolean
    isVerified: boolean
    categoryName: string | null
    categoryIcon: string | null
    isSaved: boolean
  }
}

const priceRangeDisplay = (range: string | null) => {
  if (!range) return null

  const priceMap: Record<string, { signs: string; label: string }> = {
    budget: { signs: "$", label: "Budget-friendly" },
    moderate: { signs: "$$", label: "Moderate" },
    premium: { signs: "$$$", label: "Premium" },
    luxury: { signs: "$$$$", label: "Luxury" },
  }

  return priceMap[range] ?? { signs: range, label: range }
}

const ratingStars = (rating: string | null) => {
  const numRating = parseFloat(rating ?? "0")
  const fullStars = Math.floor(numRating)
  const hasHalf = numRating % 1 >= 0.5

  return { fullStars, hasHalf, numRating }
}

const categoryGradients: Record<string, string> = {
  venue: "from-amber-400 to-orange-500",
  catering: "from-emerald-400 to-teal-500",
  photography: "from-violet-400 to-purple-500",
  florist: "from-pink-400 to-rose-500",
  music: "from-blue-400 to-indigo-500",
  cake: "from-yellow-400 to-amber-500",
  decor: "from-fuchsia-400 to-pink-500",
  beauty: "from-rose-400 to-red-500",
  default: "from-stone-400 to-stone-500",
}

export const VendorCard = ({ vendor }: VendorCardProps) => {
  const navigate = useNavigate()
  const [isPending, startTransition] = useTransition()
  const price = priceRangeDisplay(vendor.priceRange)
  const stars = ratingStars(vendor.rating)
  const gradient =
    categoryGradients[vendor.categoryName?.toLowerCase() ?? "default"] ??
    categoryGradients.default

  const handleSaveToggle = (e: React.MouseEvent) => {
    e.stopPropagation()
    startTransition(async () => {
      try {
        if (vendor.isSaved) {
          await unsaveVendor(vendor.id)
          toast.success("Vendor removed from saved list")
        } else {
          await saveVendor({ vendor_id: vendor.id })
          toast.success("Vendor saved to your list")
        }
      } catch {
        toast.error("Failed to update saved status")
      }
    })
  }

  const handleClick = () => {
    navigate(`/vendors/${vendor.id}`)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      handleClick()
    }
  }

  return (
    <Card
      className="group cursor-pointer gap-0 overflow-hidden py-0 transition-shadow hover:shadow-md"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="article"
      aria-label={`${vendor.name} - ${vendor.categoryName ?? "Vendor"}`}
    >
      <div className={`relative h-40 bg-linear-to-br ${gradient}`}>
        <div className="flex h-full items-center justify-center">
          <span className="text-4xl font-bold text-white/30">
            {vendor.categoryName?.charAt(0)?.toUpperCase() ?? "V"}
          </span>
        </div>

        {vendor.isFeatured && (
          <Badge className="absolute top-3 left-3 gap-1 bg-amber-500 text-white">
            <Sparkles className="size-3" aria-hidden="true" />
            Featured
          </Badge>
        )}

        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="absolute top-2 right-2 size-8 rounded-full bg-white/80 p-0 backdrop-blur-sm hover:bg-white"
                onClick={handleSaveToggle}
                disabled={isPending}
                aria-label={vendor.isSaved ? "Remove from saved" : "Save vendor"}
              >
                {vendor.isSaved ? (
                  <BookmarkCheck className="size-4 text-amber-600" />
                ) : (
                  <Bookmark className="size-4 text-stone-600" />
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              {vendor.isSaved ? "Unsave" : "Save to your list"}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      <CardContent className="space-y-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <h3 className="flex items-center gap-1.5 truncate text-base font-semibold text-stone-900">
              {vendor.name}
              {vendor.isVerified && (
                <BadgeCheck
                  className="size-4 shrink-0 text-blue-500"
                  aria-label="Verified vendor"
                />
              )}
            </h3>
            {vendor.categoryName && (
              <Badge variant="secondary" className="mt-1 bg-stone-100 text-stone-600">
                {vendor.categoryName}
              </Badge>
            )}
          </div>
          {price && (
            <span
              className="shrink-0 text-sm font-semibold text-amber-700"
              aria-label={price.label}
            >
              {price.signs}
            </span>
          )}
        </div>

        {vendor.location && (
          <div className="flex items-center gap-1 text-sm text-stone-500">
            <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{vendor.location}</span>
          </div>
        )}

        {stars.numRating > 0 && (
          <div className="flex items-center gap-1.5">
            <div className="flex" aria-label={`Rating: ${stars.numRating} out of 5`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`size-3.5 ${
                    i < stars.fullStars
                      ? "fill-amber-400 text-amber-400"
                      : i === stars.fullStars && stars.hasHalf
                        ? "fill-amber-400/50 text-amber-400"
                        : "text-stone-300"
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="text-xs text-stone-500">
              {stars.numRating.toFixed(1)}
              {vendor.reviewCount ? ` (${vendor.reviewCount})` : ""}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
