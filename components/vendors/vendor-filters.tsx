import { useState, useEffect, useCallback } from "react"
import { useNavigate, useSearchParams } from "react-router"
import { Search, X, SlidersHorizontal } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

type Category = {
  id: string
  name: string
  icon: string | null
}

type VendorFiltersProps = {
  categories: Category[]
}

const priceRanges = [
  { value: "all", label: "All Prices" },
  { value: "budget", label: "$ Budget" },
  { value: "moderate", label: "$$ Moderate" },
  { value: "premium", label: "$$$ Premium" },
  { value: "luxury", label: "$$$$ Luxury" },
]

export const VendorFilters = ({ categories }: VendorFiltersProps) => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const currentCategory = searchParams.get("category") ?? ""
  const currentSearch = searchParams.get("search") ?? ""
  const currentPrice = searchParams.get("price") ?? ""

  const [searchValue, setSearchValue] = useState(currentSearch)

  const updateParams = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString())

      if (value && value !== "all") {
        params.set(key, value)
      } else {
        params.delete(key)
      }

      navigate(`/vendors?${params.toString()}`)
    },
    [navigate, searchParams]
  )

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (searchValue !== currentSearch) {
        updateParams("search", searchValue)
      }
    }, 300)

    return () => clearTimeout(timeout)
  }, [searchValue, currentSearch, updateParams])

  const handleCategoryClick = (categoryId: string) => {
    updateParams("category", currentCategory === categoryId ? "" : categoryId)
  }

  const handleClearFilters = () => {
    setSearchValue("")
    navigate("/vendors")
  }

  const hasActiveFilters = currentCategory || currentSearch || currentPrice

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative max-w-sm flex-1">
          <Search
            className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-stone-400"
            aria-hidden="true"
          />
          <Input
            placeholder="Search vendors..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="pl-9"
            aria-label="Search vendors by name or location"
          />
        </div>

        <div className="flex items-center gap-2">
          <SlidersHorizontal className="size-4 text-stone-400" aria-hidden="true" />
          <Select
            value={currentPrice || "all"}
            onValueChange={(val) => updateParams("price", val)}
          >
            <SelectTrigger className="w-40" aria-label="Filter by price range">
              <SelectValue placeholder="Price Range" />
            </SelectTrigger>
            <SelectContent>
              {priceRanges.map((range) => (
                <SelectItem key={range.value} value={range.value}>
                  {range.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearFilters}
              className="text-stone-500"
              aria-label="Clear all filters"
            >
              <X className="mr-1 size-3.5" />
              Clear
            </Button>
          )}
        </div>
      </div>

      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter by category"
      >
        <Button
          variant={!currentCategory ? "default" : "outline"}
          size="sm"
          className="rounded-full"
          onClick={() => updateParams("category", "")}
          aria-pressed={!currentCategory}
        >
          All
        </Button>
        {categories.map((category) => (
          <Button
            key={category.id}
            variant={currentCategory === category.id ? "default" : "outline"}
            size="sm"
            className={cn(
              "rounded-full",
              currentCategory === category.id && "bg-stone-800 hover:bg-stone-700"
            )}
            onClick={() => handleCategoryClick(category.id)}
            aria-pressed={currentCategory === category.id}
          >
            {category.name}
          </Button>
        ))}
      </div>

      {hasActiveFilters && (
        <div
          className="flex flex-wrap items-center gap-2"
          aria-label="Active filters"
        >
          <span className="text-xs font-medium text-stone-500">Active filters:</span>
          {currentSearch && (
            <Badge
              variant="secondary"
              className="cursor-pointer gap-1 bg-stone-100"
              onClick={() => {
                setSearchValue("")
                updateParams("search", "")
              }}
              tabIndex={0}
              role="button"
              aria-label={`Remove search filter: ${currentSearch}`}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  setSearchValue("")
                  updateParams("search", "")
                }
              }}
            >
              Search: {currentSearch}
              <X className="size-3" aria-hidden="true" />
            </Badge>
          )}
          {currentCategory && (
            <Badge
              variant="secondary"
              className="cursor-pointer gap-1 bg-stone-100"
              onClick={() => updateParams("category", "")}
              tabIndex={0}
              role="button"
              aria-label="Remove category filter"
              onKeyDown={(e) => {
                if (e.key === "Enter") updateParams("category", "")
              }}
            >
              Category: {categories.find((c) => c.id === currentCategory)?.name}
              <X className="size-3" aria-hidden="true" />
            </Badge>
          )}
          {currentPrice && (
            <Badge
              variant="secondary"
              className="cursor-pointer gap-1 bg-stone-100"
              onClick={() => updateParams("price", "")}
              tabIndex={0}
              role="button"
              aria-label="Remove price filter"
              onKeyDown={(e) => {
                if (e.key === "Enter") updateParams("price", "")
              }}
            >
              Price: {priceRanges.find((p) => p.value === currentPrice)?.label}
              <X className="size-3" aria-hidden="true" />
            </Badge>
          )}
        </div>
      )}
    </div>
  )
}
