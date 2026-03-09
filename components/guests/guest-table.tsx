import { useState, useMemo, useTransition } from "react"
import { toast } from "sonner"
import {
  Search,
  MoreHorizontal,
  Pencil,
  Trash2,
  UserPlus,
  ArrowUpDown,
} from "lucide-react"
import { updateGuest, deleteGuest } from "@/src/lib/api/guests"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { GuestForm } from "./guest-form"
import { CSVImportDialog } from "./csv-import-dialog"
import type { RsvpStatus } from "@/types"

type GuestWithTable = {
  id: string
  name: string
  email: string | null
  phone: string | null
  groupTag: string | null
  plusOne: boolean
  dietary: string | null
  rsvpStatus: RsvpStatus
  tableId: string | null
  tableName: string | null
  note: string | null
  createdAt: Date
  updatedAt: Date
}

type GuestTableProps = {
  guests: GuestWithTable[]
}

type SortField = "name" | "groupTag" | "rsvpStatus" | "createdAt"
type SortDirection = "asc" | "desc"

const rsvpStyles: Record<RsvpStatus, string> = {
  pending: "bg-amber-100 text-amber-700 hover:bg-amber-200",
  confirmed: "bg-emerald-100 text-emerald-700 hover:bg-emerald-200",
  declined: "bg-red-100 text-red-700 hover:bg-red-200",
}

const rsvpCycle: Record<RsvpStatus, RsvpStatus> = {
  pending: "confirmed",
  confirmed: "declined",
  declined: "pending",
}

const groupStyles: Record<string, string> = {
  family: "bg-purple-100 text-purple-700",
  friend: "bg-blue-100 text-blue-700",
  colleague: "bg-teal-100 text-teal-700",
  other: "bg-stone-100 text-stone-700",
}

export const GuestTable = ({ guests }: GuestTableProps) => {
  const [search, setSearch] = useState("")
  const [sortField, setSortField] = useState<SortField>("createdAt")
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc")
  const [editingGuest, setEditingGuest] = useState<GuestWithTable | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [showImport, setShowImport] = useState(false)
  const [isPending, startTransition] = useTransition()

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"))
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  const filteredAndSortedGuests = useMemo(() => {
    const filtered = guests.filter((guest) =>
      guest.name.toLowerCase().includes(search.toLowerCase())
    )

    return filtered.sort((a, b) => {
      const valA = a[sortField] ?? ""
      const valB = b[sortField] ?? ""
      const comparison =
        valA instanceof Date && valB instanceof Date
          ? valA.getTime() - valB.getTime()
          : String(valA).localeCompare(String(valB))
      return sortDirection === "asc" ? comparison : -comparison
    })
  }, [guests, search, sortField, sortDirection])

  const handleRsvpToggle = (guest: GuestWithTable) => {
    const nextStatus = rsvpCycle[guest.rsvpStatus]
    startTransition(async () => {
      try {
        await updateGuest(guest.id, { rsvp_status: nextStatus })
        toast.success(`RSVP updated to ${nextStatus}`)
      } catch {
        toast.error("Failed to update RSVP status")
      }
    })
  }

  const handleDelete = (id: string) => {
    startTransition(async () => {
      try {
        await deleteGuest(id)
        toast.success("Guest removed")
      } catch {
        toast.error("Failed to remove guest")
      }
    })
  }

  const handleEdit = (guest: GuestWithTable) => {
    setEditingGuest(guest)
    setShowForm(true)
  }

  const handleAddNew = () => {
    setEditingGuest(null)
    setShowForm(true)
  }

  const SortableHeader = ({
    field,
    children,
  }: {
    field: SortField
    children: React.ReactNode
  }) => (
    <Button
      variant="ghost"
      size="sm"
      className="-ml-3 h-8 font-medium"
      onClick={() => handleSort(field)}
      aria-label={`Sort by ${field}`}
    >
      {children}
      <ArrowUpDown className="ml-1 size-3.5" />
    </Button>
  )

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm flex-1">
          <Search
            className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-stone-400"
            aria-hidden="true"
          />
          <Input
            placeholder="Search guests..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
            aria-label="Search guests by name"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setShowImport(true)}
            aria-label="Import guests from CSV"
          >
            Import CSV
          </Button>
          <Button onClick={handleAddNew} aria-label="Add a new guest">
            <UserPlus className="mr-2 size-4" />
            Add Guest
          </Button>
        </div>
      </div>

      <div className="rounded-lg border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>
                <SortableHeader field="name">Name</SortableHeader>
              </TableHead>
              <TableHead className="hidden md:table-cell">Email</TableHead>
              <TableHead>
                <SortableHeader field="groupTag">Group</SortableHeader>
              </TableHead>
              <TableHead>
                <SortableHeader field="rsvpStatus">RSVP</SortableHeader>
              </TableHead>
              <TableHead className="hidden lg:table-cell">Plus One</TableHead>
              <TableHead className="hidden xl:table-cell">Dietary</TableHead>
              <TableHead className="w-12">
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAndSortedGuests.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="h-32 text-center text-stone-500"
                >
                  {search
                    ? "No guests match your search."
                    : "No guests added yet. Click \"Add Guest\" to get started."}
                </TableCell>
              </TableRow>
            ) : (
              filteredAndSortedGuests.map((guest) => (
                <TableRow key={guest.id}>
                  <TableCell className="font-medium text-stone-900">
                    {guest.name}
                  </TableCell>
                  <TableCell className="hidden text-stone-500 md:table-cell">
                    {guest.email || "—"}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="secondary"
                      className={groupStyles[guest.groupTag ?? "other"]}
                    >
                      {guest.groupTag ?? "other"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <button
                      type="button"
                      onClick={() => handleRsvpToggle(guest)}
                      disabled={isPending}
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-stone-400 focus:ring-offset-2 ${rsvpStyles[guest.rsvpStatus]}`}
                      aria-label={`RSVP status: ${guest.rsvpStatus}. Click to change.`}
                      tabIndex={0}
                    >
                      {guest.rsvpStatus}
                    </button>
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    {guest.plusOne ? (
                      <Badge variant="outline" className="border-amber-300 text-amber-700">
                        +1
                      </Badge>
                    ) : (
                      <span className="text-stone-400">—</span>
                    )}
                  </TableCell>
                  <TableCell className="hidden text-stone-500 xl:table-cell">
                    {guest.dietary || "—"}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="size-8 p-0"
                          aria-label={`Actions for ${guest.name}`}
                        >
                          <MoreHorizontal className="size-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEdit(guest)}>
                          <Pencil className="mr-2 size-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          variant="destructive"
                          onClick={() => handleDelete(guest.id)}
                        >
                          <Trash2 className="mr-2 size-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <GuestForm
        open={showForm}
        onOpenChange={setShowForm}
        guest={editingGuest}
      />

      <CSVImportDialog open={showImport} onOpenChange={setShowImport} />
    </div>
  )
}
