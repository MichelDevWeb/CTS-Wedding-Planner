import { useTransition } from "react"
import { format, isBefore, isAfter, addDays, parseISO } from "date-fns"
import { MoreHorizontal, Trash2 } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import {
  toggleChecklistItem,
  deleteChecklistItem,
} from "@/src/lib/api/checklist"

type UserChecklistItem = {
  id: string
  title: string
  description: string | null
  dueDate: string | null
  isCompleted: boolean
  categoryId: string
}

type ChecklistItemProps = {
  item: UserChecklistItem
}

const getDueDateStatus = (dueDate: string | null, isCompleted: boolean) => {
  if (!dueDate) return null
  if (isCompleted) return "completed"

  const parsed = parseISO(dueDate)
  const today = new Date()
  const upcoming = addDays(today, 14)

  if (isBefore(parsed, today)) return "overdue"
  if (!isAfter(parsed, upcoming)) return "upcoming"
  return "future"
}

const dueDateBadgeConfig = {
  overdue: { variant: "destructive" as const, className: "" },
  upcoming: {
    variant: "outline" as const,
    className: "border-amber-300 text-amber-700 bg-amber-50",
  },
  completed: {
    variant: "outline" as const,
    className: "border-emerald-300 text-emerald-700 bg-emerald-50",
  },
  future: { variant: "secondary" as const, className: "" },
}

export const ChecklistItem = ({ item }: ChecklistItemProps) => {
  const [isPending, startTransition] = useTransition()

  const handleToggle = (checked: boolean) => {
    startTransition(async () => {
      await toggleChecklistItem(item.id, checked)
    })
  }

  const handleDelete = () => {
    startTransition(async () => {
      await deleteChecklistItem(item.id)
    })
  }

  const status = getDueDateStatus(item.dueDate, item.isCompleted)
  const badgeConfig = status ? dueDateBadgeConfig[status] : null

  return (
    <div
      className="flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-stone-50"
      role="listitem"
    >
      <Checkbox
        checked={item.isCompleted}
        onCheckedChange={handleToggle}
        disabled={isPending}
        aria-label={`Mark "${item.title}" as ${item.isCompleted ? "incomplete" : "complete"}`}
        className="data-[state=checked]:bg-emerald-600 data-[state=checked]:border-emerald-600"
      />

      <div className="flex-1 min-w-0">
        <p
          className={`text-sm font-medium ${
            item.isCompleted
              ? "text-stone-400 line-through"
              : "text-stone-900"
          }`}
        >
          {item.title}
        </p>
        {item.description && (
          <p className="mt-0.5 truncate text-xs text-stone-400">
            {item.description}
          </p>
        )}
      </div>

      {item.dueDate && badgeConfig && (
        <Badge variant={badgeConfig.variant} className={badgeConfig.className}>
          {format(parseISO(item.dueDate), "MMM d")}
        </Badge>
      )}

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 text-stone-400 hover:text-stone-600"
            aria-label="Task actions"
          >
            <MoreHorizontal className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem
            variant="destructive"
            onClick={handleDelete}
            disabled={isPending}
          >
            <Trash2 className="size-4" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
