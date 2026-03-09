import { useTransition } from "react"
import { Trash2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { BudgetItemForm } from "@/components/budget/budget-item-form"
import { deleteBudgetItem } from "@/src/lib/api/budget"
import type { PaymentStatus } from "@/types"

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

type CategoryWithData = BudgetCategory & {
  items: BudgetItem[]
  totalEstimated: number
  totalActual: number
  actualPercent: string
}

type BudgetCategoryCardProps = {
  category: CategoryWithData
  allCategories: BudgetCategory[]
  budgetTotal: number
}

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)

const paymentStatusConfig: Record<
  PaymentStatus,
  { label: string; variant: "destructive" | "outline" | "default"; className: string }
> = {
  unpaid: {
    label: "Unpaid",
    variant: "destructive",
    className: "",
  },
  deposit_paid: {
    label: "Deposit Paid",
    variant: "outline",
    className: "border-amber-300 text-amber-700 bg-amber-50",
  },
  fully_paid: {
    label: "Fully Paid",
    variant: "default",
    className: "bg-emerald-600 text-white",
  },
}

const BudgetItemRow = ({
  item,
  allCategories,
}: {
  item: BudgetItem
  allCategories: BudgetCategory[]
}) => {
  const [isPending, startTransition] = useTransition()
  const config = paymentStatusConfig[item.paymentStatus as PaymentStatus]

  const handleDelete = () => {
    startTransition(async () => {
      await deleteBudgetItem(item.id)
    })
  }

  return (
    <div className="flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-stone-50">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-stone-900">{item.name}</p>
        {item.note && (
          <p className="mt-0.5 truncate text-xs text-stone-400">{item.note}</p>
        )}
      </div>

      <div className="flex items-center gap-4 text-right">
        <div>
          <p className="text-xs text-stone-400">Estimated</p>
          <p className="text-sm font-medium text-stone-600">
            {formatCurrency(Number(item.estimatedCost))}
          </p>
        </div>
        <div>
          <p className="text-xs text-stone-400">Actual</p>
          <p className="text-sm font-semibold text-stone-900">
            {formatCurrency(Number(item.actualCost))}
          </p>
        </div>
      </div>

      <Badge variant={config.variant} className={config.className}>
        {config.label}
      </Badge>

      <div className="flex items-center gap-1">
        <BudgetItemForm
          categories={allCategories}
          editItem={item}
        />
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0 text-stone-400 hover:text-red-600"
          onClick={handleDelete}
          disabled={isPending}
          aria-label={`Delete ${item.name}`}
        >
          <Trash2 className="size-3.5" />
        </Button>
      </div>
    </div>
  )
}

export const BudgetCategoryCard = ({
  category,
  allCategories,
  budgetTotal,
}: BudgetCategoryCardProps) => {
  const suggestedPct = Number(category.suggestedPercentage ?? 0)
  const actualPct = Number(category.actualPercent)
  const isOver = actualPct > suggestedPct && suggestedPct > 0

  return (
    <Card className="border-stone-200 bg-white">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            {category.icon && (
              <span className="text-lg">{category.icon}</span>
            )}
            <span className="text-stone-900">{category.name}</span>
          </CardTitle>
          <div className="flex items-center gap-3">
            <div className="text-right text-xs">
              <span className="text-stone-400">Suggested: </span>
              <span className="font-medium text-stone-600">{suggestedPct}%</span>
              <span className="mx-1 text-stone-300">|</span>
              <span className="text-stone-400">Actual: </span>
              <span className={`font-semibold ${isOver ? "text-red-600" : "text-emerald-600"}`}>
                {actualPct}%
              </span>
            </div>
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between text-sm">
          <span className="text-stone-500">
            {formatCurrency(category.totalActual)} of{" "}
            {formatCurrency(category.totalEstimated)} estimated
          </span>
        </div>

        {category.totalEstimated > 0 && (
          <Progress
            value={Math.min(
              (category.totalActual / category.totalEstimated) * 100,
              100
            )}
            className={`mt-2 h-2 ${
              isOver
                ? "*:data-[slot=progress-indicator]:bg-red-500"
                : "*:data-[slot=progress-indicator]:bg-emerald-500"
            } bg-stone-100`}
          />
        )}
      </CardHeader>

      <CardContent>
        {category.items.length > 0 && (
          <>
            <Separator className="mb-2" />
            <div className="space-y-1" role="list" aria-label={`${category.name} budget items`}>
              {category.items.map((item) => (
                <BudgetItemRow
                  key={item.id}
                  item={item}
                  allCategories={allCategories}
                />
              ))}
            </div>
          </>
        )}

        <div className="mt-3">
          <BudgetItemForm
            categories={allCategories}
            defaultCategoryId={category.id}
          />
        </div>
      </CardContent>
    </Card>
  )
}
