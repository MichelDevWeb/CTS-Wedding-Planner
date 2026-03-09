import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useTransition } from "react"
import { toast } from "sonner"
import { createGuestSchema, updateGuestSchema } from "@/lib/validators/guest"
import type { CreateGuestInput, UpdateGuestInput } from "@/lib/validators/guest"
import { createGuest, updateGuest } from "@/src/lib/api/guests"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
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
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type Guest = {
  id: string
  name: string
  email: string | null
  phone: string | null
  groupTag: string | null
  plusOne: boolean
  dietary: string | null
  rsvpStatus: string | null
  note: string | null
}

type GuestFormProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  guest?: Guest | null
}

const groupOptions = [
  { value: "family", label: "Family" },
  { value: "friend", label: "Friend" },
  { value: "colleague", label: "Colleague" },
  { value: "other", label: "Other" },
]

export const GuestForm = ({ open, onOpenChange, guest }: GuestFormProps) => {
  const [isPending, startTransition] = useTransition()
  const isEditing = !!guest

  const form = useForm<CreateGuestInput | UpdateGuestInput>({
    resolver: zodResolver(isEditing ? updateGuestSchema : createGuestSchema),
    defaultValues: {
      ...(isEditing ? { id: guest.id } : {}),
      name: guest?.name ?? "",
      email: guest?.email ?? "",
      phone: guest?.phone ?? "",
      groupTag: (guest?.groupTag as CreateGuestInput["groupTag"]) ?? "friend",
      plusOne: guest?.plusOne ?? false,
      dietary: guest?.dietary ?? "",
      note: guest?.note ?? "",
    },
  })

  const handleSubmit = (data: CreateGuestInput | UpdateGuestInput) => {
    startTransition(async () => {
      try {
        if (isEditing) {
          const { id, ...rest } = data as UpdateGuestInput
          await updateGuest(id, {
            name: rest.name,
            email: rest.email,
            phone: rest.phone,
            group_tag: rest.groupTag,
            plus_one: rest.plusOne,
            dietary: rest.dietary,
            note: rest.note,
            rsvp_status: rest.rsvpStatus,
          })
          toast.success("Guest updated successfully")
        } else {
          const input = data as CreateGuestInput
          await createGuest({
            name: input.name,
            email: input.email,
            phone: input.phone,
            group_tag: input.groupTag,
            plus_one: input.plusOne,
            dietary: input.dietary,
            note: input.note,
          })
          toast.success("Guest added successfully")
        }
        form.reset()
        onOpenChange(false)
      } catch {
        toast.error(isEditing ? "Failed to update guest" : "Failed to add guest")
      }
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit Guest" : "Add Guest"}</DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Update the guest details below."
              : "Fill in the details to add a new guest to your list."}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-4"
          >
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name *</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Full name"
                      {...field}
                      aria-required="true"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="email@example.com"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone</FormLabel>
                    <FormControl>
                      <Input placeholder="Phone number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="groupTag"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Group</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger className="w-full" aria-label="Select guest group">
                        <SelectValue placeholder="Select group" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {groupOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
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
              name="plusOne"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center gap-3 space-y-0 rounded-md border p-3">
                  <FormControl>
                    <Checkbox
                      checked={field.value as boolean}
                      onCheckedChange={field.onChange}
                      aria-label="Plus one"
                    />
                  </FormControl>
                  <FormLabel className="cursor-pointer font-normal">
                    Plus One (+1)
                  </FormLabel>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="dietary"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Dietary Restrictions</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g. Vegetarian, Gluten-free"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="note"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Note</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Any additional notes..."
                      className="resize-none"
                      rows={3}
                      {...field}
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
                onClick={() => onOpenChange(false)}
                disabled={isPending}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isPending}>
                {isPending
                  ? "Saving..."
                  : isEditing
                    ? "Update Guest"
                    : "Add Guest"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
