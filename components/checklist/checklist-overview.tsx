import { useState, useMemo } from "react"
import { isBefore, isAfter, addDays, parseISO } from "date-fns"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { ChecklistItem } from "@/components/checklist/checklist-item"
import { AddTaskDialog } from "@/components/checklist/add-task-dialog"

type ChecklistCategory = {
  id: string
  name: string
  icon: string | null
}

type UserChecklistItem = {
  id: string
  title: string
  description: string | null
  dueDate: string | null
  isCompleted: boolean
  categoryId: string
}

type FilterTab = "all" | "overdue" | "upcoming" | "completed"

type ChecklistOverviewProps = {
  categories: ChecklistCategory[]
  items: UserChecklistItem[]
}

export const ChecklistOverview = ({
  categories,
  items,
}: ChecklistOverviewProps) => {
  const [filter, setFilter] = useState<FilterTab>("all")

  const today = useMemo(() => new Date(), [])
  const upcomingThreshold = useMemo(() => addDays(today, 14), [today])

  const completedCount = items.filter((item) => item.isCompleted).length
  const totalCount = items.length
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

  const filteredItems = useMemo(() => {
    switch (filter) {
      case "completed":
        return items.filter((item) => item.isCompleted)
      case "overdue":
        return items.filter(
          (item) =>
            !item.isCompleted &&
            item.dueDate &&
            isBefore(parseISO(item.dueDate), today)
        )
      case "upcoming":
        return items.filter(
          (item) =>
            !item.isCompleted &&
            item.dueDate &&
            !isBefore(parseISO(item.dueDate), today) &&
            isBefore(parseISO(item.dueDate), upcomingThreshold)
        )
      case "all":
      default:
        return items
    }
  }, [items, filter, today, upcomingThreshold])

  const categoriesWithItems = useMemo(() => {
    return categories
      .map((cat) => ({
        ...cat,
        items: filteredItems.filter((item) => item.categoryId === cat.id),
      }))
      .filter((cat) => cat.items.length > 0)
  }, [categories, filteredItems])

  const overdueCount = items.filter(
    (item) =>
      !item.isCompleted &&
      item.dueDate &&
      isBefore(parseISO(item.dueDate), today)
  ).length

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-stone-500">Overall Progress</p>
            <p className="mt-1 text-3xl font-bold text-stone-900">
              {progressPercent}%
            </p>
            <p className="text-sm text-stone-500">
              {completedCount} of {totalCount} tasks completed
            </p>
          </div>
          <AddTaskDialog categories={categories} />
        </div>
        <div className="mt-4">
          <Progress
            value={progressPercent}
            className="h-3 bg-stone-100"
          />
        </div>
      </div>

      <Tabs
        value={filter}
        onValueChange={(val) => setFilter(val as FilterTab)}
      >
        <TabsList>
          <TabsTrigger value="all">
            All ({totalCount})
          </TabsTrigger>
          <TabsTrigger value="overdue">
            <span className={overdueCount > 0 ? "text-red-600" : ""}>
              Overdue ({overdueCount})
            </span>
          </TabsTrigger>
          <TabsTrigger value="upcoming">
            Upcoming
          </TabsTrigger>
          <TabsTrigger value="completed">
            Completed ({completedCount})
          </TabsTrigger>
        </TabsList>

        <TabsContent value={filter} className="mt-4">
          {categoriesWithItems.length === 0 ? (
            <div className="rounded-xl border border-dashed border-stone-300 bg-stone-50 py-12 text-center">
              <p className="text-stone-500">
                {filter === "all"
                  ? "No tasks yet. Add your first task!"
                  : `No ${filter} tasks.`}
              </p>
            </div>
          ) : (
            <Accordion
              type="multiple"
              defaultValue={categoriesWithItems.map((cat) => cat.id)}
              className="space-y-3"
            >
              {categoriesWithItems.map((category) => (
                <AccordionItem
                  key={category.id}
                  value={category.id}
                  className="rounded-xl border border-stone-200 bg-white px-4 shadow-sm"
                >
                  <AccordionTrigger className="hover:no-underline">
                    <div className="flex items-center gap-3">
                      {category.icon && (
                        <span className="text-lg">{category.icon}</span>
                      )}
                      <div className="text-left">
                        <p className="font-semibold text-stone-900">
                          {category.name}
                        </p>
                        <p className="text-xs text-stone-500">
                          {category.items.filter((i) => i.isCompleted).length}/
                          {category.items.length} completed
                        </p>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-1">
                      {category.items.map((item) => (
                        <ChecklistItem key={item.id} item={item} />
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
