import { useEffect } from "react"
import { Link, useSearchParams } from "react-router"
import { useQuery } from "@tanstack/react-query"
import { Heart, Loader2 } from "lucide-react"
import { getVendorCategories, getVendors } from "@/src/lib/api/vendors"
import { VendorFilters } from "@/components/vendors/vendor-filters"
import { VendorCard } from "@/components/vendors/vendor-card"
import { Button } from "@/components/ui/button"

const VendorsPage = () => {
  const [searchParams] = useSearchParams()

  useEffect(() => {
    document.title = "Vendor Directory — CTS Wedding Planner"
  }, [])

  const { data: categories = [] } = useQuery({
    queryKey: ["vendor-categories"],
    queryFn: getVendorCategories,
  })

  const { data: vendorList = [], isLoading } = useQuery({
    queryKey: [
      "vendors",
      searchParams.get("category"),
      searchParams.get("search"),
      searchParams.get("price"),
    ],
    queryFn: () =>
      getVendors({
        categoryId: searchParams.get("category") ?? undefined,
        search: searchParams.get("search") ?? undefined,
        priceRange: searchParams.get("price") ?? undefined,
      }),
  })

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <Loader2 className="size-8 animate-spin text-primary" aria-hidden="true" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-stone-900">
            Vendor Directory
          </h1>
          <p className="text-stone-500">
            Browse trusted wedding vendors and save your favorites.
          </p>
        </div>
        <Button asChild variant="outline">
          <Link to="/vendors/my-vendors" aria-label="View my saved vendors">
            <Heart className="mr-2 size-4" />
            My Vendors
          </Link>
        </Button>
      </div>

      <VendorFilters categories={categories} />

      {vendorList.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-stone-300 bg-stone-50 py-16">
          <p className="text-lg font-medium text-stone-600">No vendors found</p>
          <p className="mt-1 text-sm text-stone-500">
            Try adjusting your filters or search terms.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {vendorList.map((vendor) => (
            <VendorCard key={vendor.id as string} vendor={vendor as never} />
          ))}
        </div>
      )}
    </div>
  )
}

export default VendorsPage
