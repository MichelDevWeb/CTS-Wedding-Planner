import { useEffect } from "react"
import { useQuery } from "@tanstack/react-query"
import { Loader2 } from "lucide-react"
import { getBudgetCategories, getBudgetItems, getBudgetTotals } from "@/src/lib/api/budget"
import { getWeddingProfile } from "@/src/lib/api/wedding-profiles"
import { BudgetOverview } from "@/components/budget/budget-overview"

const BudgetPage = () => {
  useEffect(() => {
    document.title = "Budget Tracker — CTS Wedding Planner"
  }, [])

  const { data: categories = [] } = useQuery({
    queryKey: ["budget-categories"],
    queryFn: getBudgetCategories,
  })

  const { data: items = [], isLoading } = useQuery({
    queryKey: ["budget-items"],
    queryFn: getBudgetItems,
  })

  const { data: totals } = useQuery({
    queryKey: ["budget-totals"],
    queryFn: getBudgetTotals,
  })

  const { data: profile } = useQuery({
    queryKey: ["wedding-profile"],
    queryFn: getWeddingProfile,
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
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">
          Budget Tracker
        </h1>
        <p className="text-stone-500">
          Manage your wedding expenses and keep everything on track.
        </p>
      </div>
      <BudgetOverview
        categories={categories}
        items={items}
        budgetTotal={profile?.budget_total ? Number(profile.budget_total) : 0}
        totalEstimated={totals?.totalEstimated ?? 0}
        totalActual={totals?.totalActual ?? 0}
      />
    </div>
  )
}

export default BudgetPage
