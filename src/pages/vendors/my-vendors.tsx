import { useEffect } from "react"
import { Link } from "react-router"
import { useQuery } from "@tanstack/react-query"
import { ArrowLeft, Package, Loader2 } from "lucide-react"
import { getSavedVendors } from "@/src/lib/api/vendors"
import { SavedVendorCard } from "@/components/vendors/saved-vendor-card"
import { Button } from "@/components/ui/button"

const MyVendorsPage = () => {
  useEffect(() => {
    document.title = "My Vendors — CTS Wedding Planner"
  }, [])

  const { data: savedVendors = [], isLoading } = useQuery({
    queryKey: ["saved-vendors"],
    queryFn: getSavedVendors,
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
          <div className="mb-2">
            <Button asChild variant="ghost" size="sm" className="text-stone-500">
              <Link to="/vendors" aria-label="Back to vendor directory">
                <ArrowLeft className="mr-1 size-4" />
                Back to Directory
              </Link>
            </Button>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-stone-900">
            My Vendors
          </h1>
          <p className="text-stone-500">
            Manage your saved vendors, contracts, and payment schedules.
          </p>
        </div>
      </div>

      {savedVendors.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-stone-300 bg-stone-50 py-16">
          <Package className="mb-3 size-10 text-stone-400" aria-hidden="true" />
          <p className="text-lg font-medium text-stone-600">
            No saved vendors yet
          </p>
          <p className="mt-1 text-sm text-stone-500">
            Browse the vendor directory and save vendors you&apos;re interested in.
          </p>
          <Button asChild className="mt-4">
            <Link to="/vendors">Browse Vendors</Link>
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-sm text-stone-500">
            {savedVendors.length} saved vendor{savedVendors.length !== 1 && "s"}
          </p>
          <div className="grid gap-4">
            {savedVendors.map((sv) => (
              <SavedVendorCard key={sv.id as string} savedVendor={sv as never} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default MyVendorsPage
