import { useEffect } from "react"
import { useQuery } from "@tanstack/react-query"
import { Loader2 } from "lucide-react"
import {
  getChecklistCategories,
  getUserChecklistItems,
  getUserChecklistItemCount,
  initializeUserChecklist,
} from "@/src/lib/api/checklist"
import { ChecklistOverview } from "@/components/checklist/checklist-overview"

const ChecklistPage = () => {
  useEffect(() => {
    document.title = "Wedding Checklist — CTS Wedding Planner"
  }, [])

  const { data: categories = [], isLoading: categoriesLoading } = useQuery({
    queryKey: ["checklist-categories"],
    queryFn: getChecklistCategories,
  })

  const { data: items = [], isLoading: itemsLoading, refetch } = useQuery({
    queryKey: ["checklist-items"],
    queryFn: async () => {
      const count = await getUserChecklistItemCount()
      if (count === 0) {
        await initializeUserChecklist()
      }
      return getUserChecklistItems()
    },
  })

  if (categoriesLoading || itemsLoading) {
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
          Wedding Checklist
        </h1>
        <p className="text-stone-500">
          Stay organized and track every detail of your wedding planning.
        </p>
      </div>
      <ChecklistOverview categories={categories} items={items} />
    </div>
  )
}

export default ChecklistPage
