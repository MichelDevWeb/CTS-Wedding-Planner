import { useMemo } from "react"
import { DollarSign, TrendingUp, TrendingDown, Wallet } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { BudgetCategoryCard } from "@/components/budget/budget-category-card"

type BudgetCategory = {
  id: string
  name: string
  icon: string | null
  suggestedPercentage: number | null
}

type BudgetItem = {
  id: string
  categoryId: string
  name: string
  estimatedCost: number | string
  actualCost: number | string
  paymentStatus: string
  note: string | null
}

type BudgetOverviewProps = {
  categories: BudgetCategory[]
  items: BudgetItem[]
  budgetTotal: number
  totalEstimated: number
  totalActual: number
}

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)

export const BudgetOverview = ({
  categories,
  items,
  budgetTotal,
  totalEstimated,
  totalActual,
}: BudgetOverviewProps) => {
  const remaining = budgetTotal - totalActual
  const spentPercent =
    budgetTotal > 0
      ? Math.min(Math.round((totalActual / budgetTotal) * 100), 100)
      : 0
  const isOverBudget = remaining < 0

  const categoriesWithData = useMemo(() => {
    return categories.map((cat) => {
      const categoryItems = items.filter((item) => item.categoryId === cat.id)
      const catEstimated = categoryItems.reduce(
        (sum, item) => sum + Number(item.estimatedCost ?? 0),
        0
      )
      const catActual = categoryItems.reduce(
        (sum, item) => sum + Number(item.actualCost ?? 0),
        0
      )
      const actualPercent =
        budgetTotal > 0 ? ((catActual / budgetTotal) * 100).toFixed(1) : "0"

      return {
        ...cat,
        items: categoryItems,
        totalEstimated: catEstimated,
        totalActual: catActual,
        actualPercent,
      }
    })
  }, [categories, items, budgetTotal])

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-stone-200 bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-stone-500">
              <Wallet className="size-4 text-amber-600" />
              Total Budget
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-stone-900">
              {formatCurrency(budgetTotal)}
            </p>
          </CardContent>
        </Card>

        <Card className="border-stone-200 bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-stone-500">
              <TrendingUp className="size-4 text-blue-600" />
              Estimated
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-stone-900">
              {formatCurrency(totalEstimated)}
            </p>
          </CardContent>
        </Card>

        <Card className="border-stone-200 bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-stone-500">
              <DollarSign className="size-4 text-emerald-600" />
              Spent
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-stone-900">
              {formatCurrency(totalActual)}
            </p>
            <p className="mt-1 text-xs text-stone-400">
              {spentPercent}% of budget
            </p>
          </CardContent>
        </Card>

        <Card
          className={`border-stone-200 ${isOverBudget ? "bg-red-50" : "bg-white"}`}
        >
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-stone-500">
              <TrendingDown
                className={`size-4 ${isOverBudget ? "text-red-600" : "text-emerald-600"}`}
              />
              Remaining
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p
              className={`text-2xl font-bold ${isOverBudget ? "text-red-600" : "text-emerald-600"}`}
            >
              {formatCurrency(remaining)}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-stone-200 bg-white">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-stone-500">
            Budget Utilization
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3">
            <Progress
              value={Math.min(spentPercent, 100)}
              className={`h-3 flex-1 ${isOverBudget ? "*:data-[slot=progress-indicator]:bg-red-500" : "*:data-[slot=progress-indicator]:bg-emerald-500"} bg-stone-100`}
            />
            <span
              className={`text-sm font-semibold ${isOverBudget ? "text-red-600" : "text-stone-700"}`}
            >
              {spentPercent}%
            </span>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-stone-900">
          Budget by Category
        </h2>
        {/* Future enhancement: integrate recharts for pie/bar chart visualization */}
        <div className="grid gap-4 lg:grid-cols-2">
          {categoriesWithData.map((category) => (
            <BudgetCategoryCard
              key={category.id}
              category={category}
              allCategories={categories}
              budgetTotal={budgetTotal}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
