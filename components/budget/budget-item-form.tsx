import { useState, useTransition } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Plus, Pencil } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { createBudgetItem, updateBudgetItem } from "@/src/lib/api/budget"
import {
  createBudgetItemSchema,
  updateBudgetItemSchema,
  type CreateBudgetItemInput,
  type UpdateBudgetItemInput,
} from "@/lib/validators/budget"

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

type BudgetItemFormProps = {
  categories: BudgetCategory[]
  defaultCategoryId?: string
  editItem?: BudgetItem
  trigger?: React.ReactNode
}

const PAYMENT_STATUS_OPTIONS = [
  { value: "unpaid", label: "Unpaid" },
  { value: "deposit_paid", label: "Deposit Paid" },
  { value: "fully_paid", label: "Fully Paid" },
] as const

export const BudgetItemForm = ({
  categories,
  defaultCategoryId,
  editItem,
  trigger,
}: BudgetItemFormProps) => {
  const [open, setOpen] = useState(false)
  const [isPending, startTransition] = useTransition()
  const isEditing = !!editItem

  const form = useForm({
    resolver: zodResolver(createBudgetItemSchema) as never,
    defaultValues: {
      categoryId: editItem?.categoryId ?? defaultCategoryId ?? categories[0]?.id ?? "",
      name: editItem?.name ?? "",
      estimatedCost: editItem ? Number(editItem.estimatedCost) : 0,
      actualCost: editItem ? Number(editItem.actualCost) : 0,
      paymentStatus: (editItem?.paymentStatus ?? "unpaid") as "unpaid" | "deposit_paid" | "fully_paid",
      note: editItem?.note ?? "",
    },
  })

  const handleSubmit = (values: Record<string, unknown>) => {
    startTransition(async () => {
      if (isEditing) {
        await updateBudgetItem(editItem.id, {
          name: values.name as string,
          estimated_cost: String(values.estimatedCost ?? 0),
          actual_cost: String(values.actualCost ?? 0),
          payment_status: (values.paymentStatus as string) ?? "unpaid",
          note: (values.note as string) ?? "",
        })
        setOpen(false)
      } else {
        await createBudgetItem({
          category_id: values.categoryId as string,
          name: values.name as string,
          estimated_cost: String(values.estimatedCost ?? 0),
          actual_cost: String(values.actualCost ?? 0),
          payment_status: (values.paymentStatus as string) ?? "unpaid",
          note: (values.note as string) ?? "",
        })
        form.reset()
        setOpen(false)
      }
    })
  }

  const defaultTrigger = isEditing ? (
    <Button
      variant="ghost"
      size="sm"
      className="h-8 w-8 p-0 text-stone-400 hover:text-stone-600"
      aria-label="Edit budget item"
    >
      <Pencil className="size-3.5" />
    </Button>
  ) : (
    <Button
      variant="outline"
      size="sm"
      className="border-dashed border-stone-300 text-stone-500 hover:border-amber-400 hover:text-amber-700"
    >
      <Plus className="size-4" />
      Add Item
    </Button>
  )

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger ?? defaultTrigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edit Budget Item" : "Add Budget Item"}
          </DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-4"
          >
            <FormField
              control={form.control}
              name="categoryId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>
                          {cat.icon && `${cat.icon} `}
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Item Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., Florist deposit"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="estimatedCost"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Estimated Cost</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-sm">
                          $
                        </span>
                        <Input
                          type="number"
                          min={0}
                          step={0.01}
                          className="pl-7"
                          {...field}
                          onChange={(e) => field.onChange(Number(e.target.value))}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="actualCost"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Actual Cost</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-sm">
                          $
                        </span>
                        <Input
                          type="number"
                          min={0}
                          step={0.01}
                          className="pl-7"
                          {...field}
                          value={field.value ?? 0}
                          onChange={(e) => field.onChange(Number(e.target.value))}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="paymentStatus"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Payment Status</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value ?? "unpaid"}
                  >
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {PAYMENT_STATUS_OPTIONS.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="note"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notes (optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Add any notes..."
                      className="resize-none"
                      {...field}
                      value={field.value ?? ""}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isPending}
                className="bg-amber-600 hover:bg-amber-700 text-white"
              >
                {isPending
                  ? isEditing
                    ? "Saving..."
                    : "Adding..."
                  : isEditing
                    ? "Save Changes"
                    : "Add Item"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
