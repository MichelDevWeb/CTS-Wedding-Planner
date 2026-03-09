import { useState, useTransition, useRef } from "react"
import { toast } from "sonner"
import { Upload, FileSpreadsheet, AlertCircle, CheckCircle2 } from "lucide-react"
import { bulkCreateGuests } from "@/src/lib/api/guests"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type CSVImportDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

type ParsedRow = {
  name: string
  email?: string
  phone?: string
  group?: string
}

type ImportResult = {
  successCount: number
  errorCount: number
} | null

const parseCSV = (text: string): ParsedRow[] => {
  const lines = text.trim().split("\n")
  if (lines.length < 2) return []

  const headers = lines[0]
    .split(",")
    .map((h) => h.trim().toLowerCase().replace(/"/g, ""))

  const nameIdx = headers.findIndex((h) => h.includes("name"))
  const emailIdx = headers.findIndex((h) => h.includes("email"))
  const phoneIdx = headers.findIndex((h) => h.includes("phone"))
  const groupIdx = headers.findIndex(
    (h) => h.includes("group") || h.includes("tag") || h.includes("category")
  )

  if (nameIdx === -1) return []

  return lines.slice(1).reduce<ParsedRow[]>((acc, line) => {
    if (!line.trim()) return acc

    const values = line.split(",").map((v) => v.trim().replace(/"/g, ""))
    const name = values[nameIdx]

    if (!name) return acc

    acc.push({
      name,
      email: emailIdx >= 0 ? values[emailIdx] : undefined,
      phone: phoneIdx >= 0 ? values[phoneIdx] : undefined,
      group: groupIdx >= 0 ? values[groupIdx] : undefined,
    })

    return acc
  }, [])
}

export const CSVImportDialog = ({ open, onOpenChange }: CSVImportDialogProps) => {
  const [parsedData, setParsedData] = useState<ParsedRow[]>([])
  const [result, setResult] = useState<ImportResult>(null)
  const [isPending, startTransition] = useTransition()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setResult(null)

    const reader = new FileReader()
    reader.onload = (event) => {
      const text = event.target?.result as string
      const parsed = parseCSV(text)
      if (parsed.length === 0) {
        toast.error("Could not parse CSV. Make sure it has a \"name\" column.")
        return
      }
      setParsedData(parsed)
    }
    reader.readAsText(file)
  }

  const handleImport = () => {
    startTransition(async () => {
      try {
        const guestRows = parsedData.map((row) => ({
          name: row.name,
          email: row.email || null,
          phone: row.phone || null,
          group_tag: row.group || "friend",
          plus_one: false,
        }))
        const imported = await bulkCreateGuests(guestRows)
        const count = imported.length
        setResult({ successCount: count, errorCount: parsedData.length - count })

        if (count > 0) {
          toast.success(`${count} guests imported successfully`)
        }
        if (parsedData.length - count > 0) {
          toast.error(`${parsedData.length - count} rows failed to import`)
        }
      } catch {
        toast.error("Failed to import guests")
      }
    })
  }

  const handleClose = (isOpen: boolean) => {
    if (!isOpen) {
      setParsedData([])
      setResult(null)
      if (fileInputRef.current) {
        fileInputRef.current.value = ""
      }
    }
    onOpenChange(isOpen)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileSpreadsheet className="size-5 text-stone-500" aria-hidden="true" />
            Import Guests from CSV
          </DialogTitle>
          <DialogDescription>
            Upload a CSV file with columns: name (required), email, phone, group.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div
            className="flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-stone-300 bg-stone-50 p-6 transition-colors hover:border-stone-400"
            role="region"
            aria-label="File upload area"
          >
            <Upload className="size-8 text-stone-400" aria-hidden="true" />
            <label
              htmlFor="csv-file-input"
              className="cursor-pointer text-sm font-medium text-stone-600 hover:text-stone-900"
            >
              Click to upload or drag a CSV file
            </label>
            <input
              id="csv-file-input"
              ref={fileInputRef}
              type="file"
              accept=".csv"
              onChange={handleFileChange}
              className="hidden"
              aria-label="Upload CSV file"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
            >
              Choose File
            </Button>
          </div>

          {parsedData.length > 0 && !result && (
            <div className="space-y-2">
              <p className="text-sm font-medium text-stone-700">
                Preview ({parsedData.length} guests found)
              </p>
              <div className="max-h-48 overflow-y-auto rounded-lg border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Phone</TableHead>
                      <TableHead>Group</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {parsedData.slice(0, 10).map((row, idx) => (
                      <TableRow key={idx}>
                        <TableCell className="font-medium">{row.name}</TableCell>
                        <TableCell className="text-stone-500">
                          {row.email || "—"}
                        </TableCell>
                        <TableCell className="text-stone-500">
                          {row.phone || "—"}
                        </TableCell>
                        <TableCell className="text-stone-500">
                          {row.group || "—"}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              {parsedData.length > 10 && (
                <p className="text-xs text-stone-500">
                  ...and {parsedData.length - 10} more rows
                </p>
              )}
            </div>
          )}

          {result && (
            <div className="space-y-2 rounded-lg border bg-stone-50 p-4">
              <p className="text-sm font-medium text-stone-900">Import Results</p>
              <div className="flex gap-4">
                {result.successCount > 0 && (
                  <div className="flex items-center gap-1.5 text-sm text-emerald-700">
                    <CheckCircle2 className="size-4" aria-hidden="true" />
                    {result.successCount} imported
                  </div>
                )}
                {result.errorCount > 0 && (
                  <div className="flex items-center gap-1.5 text-sm text-red-700">
                    <AlertCircle className="size-4" aria-hidden="true" />
                    {result.errorCount} failed
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => handleClose(false)}>
            {result ? "Done" : "Cancel"}
          </Button>
          {parsedData.length > 0 && !result && (
            <Button onClick={handleImport} disabled={isPending}>
              {isPending ? "Importing..." : `Import ${parsedData.length} Guests`}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
