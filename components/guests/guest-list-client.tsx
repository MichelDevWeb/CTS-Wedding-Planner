import { useState } from "react"
import { UserPlus, FileUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GuestTable } from "./guest-table"
import { GuestForm } from "./guest-form"
import { CSVImportDialog } from "./csv-import-dialog"

type Guest = {
  id: string
  name: string
  email: string | null
  phone: string | null
  groupTag: string | null
  plusOne: boolean
  dietary: string | null
  rsvpStatus: "pending" | "confirmed" | "declined"
  tableId: string | null
  tableName: string | null
  note: string | null
  createdAt: Date
  updatedAt: Date
}

type GuestListClientProps = {
  guests: Guest[]
}

export const GuestListClient = ({ guests }: GuestListClientProps) => {
  const [showAddForm, setShowAddForm] = useState(false)
  const [showImport, setShowImport] = useState(false)

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <Button
          onClick={() => setShowAddForm(true)}
          className="bg-stone-800 hover:bg-stone-700"
          aria-label="Add a new guest"
        >
          <UserPlus className="mr-2 size-4" aria-hidden="true" />
          Add Guest
        </Button>
        <Button
          variant="outline"
          onClick={() => setShowImport(true)}
          aria-label="Import guests from CSV"
        >
          <FileUp className="mr-2 size-4" aria-hidden="true" />
          Import CSV
        </Button>
      </div>

      <GuestTable guests={guests} />

      <GuestForm open={showAddForm} onOpenChange={setShowAddForm} />

      <CSVImportDialog open={showImport} onOpenChange={setShowImport} />
    </>
  )
}
