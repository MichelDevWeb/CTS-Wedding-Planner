import { CheckSquare, Wallet, Users } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

type ChecklistStats = {
  total: number
  completed: number
}

type BudgetStats = {
  total: number
  spent: number
}

type GuestStats = {
  total: number
  confirmed: number
  pending: number
  declined: number
}

type StatsCardsProps = {
  checklistStats: ChecklistStats
  budgetStats: BudgetStats
  guestStats: GuestStats
}

const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export const StatsCards = ({
  checklistStats,
  budgetStats,
  guestStats,
}: StatsCardsProps) => {
  const checklistPercentage =
    checklistStats.total > 0
      ? Math.round((checklistStats.completed / checklistStats.total) * 100)
      : 0

  const budgetRemaining = budgetStats.total - budgetStats.spent
  const budgetPercentage =
    budgetStats.total > 0
      ? Math.round((budgetStats.spent / budgetStats.total) * 100)
      : 0

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-stone-700">
            <CheckSquare
              className="size-5 text-emerald-600"
              aria-hidden="true"
            />
            Checklist Progress
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-end justify-between">
            <span className="text-3xl font-bold text-stone-800">
              {checklistStats.completed}
              <span className="text-lg font-normal text-stone-400">
                /{checklistStats.total}
              </span>
            </span>
            <span className="text-sm font-medium text-stone-500">
              {checklistPercentage}%
            </span>
          </div>
          <Progress
            value={checklistPercentage}
            aria-label={`Checklist ${checklistPercentage}% complete`}
            className="bg-emerald-100"
          />
          <p className="text-sm text-stone-500">tasks completed</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-stone-700">
            <Wallet className="size-5 text-blue-600" aria-hidden="true" />
            Budget Overview
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-end justify-between">
            <span className="text-3xl font-bold text-stone-800">
              {formatCurrency(budgetStats.spent)}
            </span>
            <span className="text-sm font-medium text-stone-500">
              of {formatCurrency(budgetStats.total)}
            </span>
          </div>
          <Progress
            value={budgetPercentage}
            aria-label={`Budget ${budgetPercentage}% spent`}
            className="bg-blue-100"
          />
          <p className="text-sm text-stone-500">
            {formatCurrency(budgetRemaining)} remaining
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-stone-700">
            <Users className="size-5 text-violet-600" aria-hidden="true" />
            Guest Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-stone-800">
            {guestStats.total}
          </div>
          <p className="mb-4 text-sm text-stone-500">total guests</p>
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-lg bg-emerald-50 p-2 text-center">
              <p className="text-lg font-semibold text-emerald-700">
                {guestStats.confirmed}
              </p>
              <p className="text-xs text-emerald-600">Confirmed</p>
            </div>
            <div className="rounded-lg bg-amber-50 p-2 text-center">
              <p className="text-lg font-semibold text-amber-700">
                {guestStats.pending}
              </p>
              <p className="text-xs text-amber-600">Pending</p>
            </div>
            <div className="rounded-lg bg-red-50 p-2 text-center">
              <p className="text-lg font-semibold text-red-700">
                {guestStats.declined}
              </p>
              <p className="text-xs text-red-600">Declined</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  )
}
