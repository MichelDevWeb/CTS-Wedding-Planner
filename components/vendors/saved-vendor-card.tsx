import { useState, useTransition } from "react"
import { toast } from "sonner"
import {
  Star,
  MapPin,
  Trash2,
  ExternalLink,
  Mail,
  Phone,
  FileText,
} from "lucide-react"
import { updateSavedVendor, unsaveVendor } from "@/src/lib/api/vendors"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import type { ContractStatus } from "@/types"

type SavedVendorCardProps = {
  savedVendor: {
    id: string
    vendorId: string
    notes: string | null
    contractStatus: ContractStatus
    paymentSchedule: string | null
    vendorName: string
    vendorDescription: string | null
    vendorLocation: string | null
    vendorPriceRange: string | null
    vendorRating: string | null
    vendorContactEmail: string | null
    vendorContactPhone: string | null
    vendorWebsite: string | null
    categoryName: string | null
  }
}

const contractStatusStyles: Record<ContractStatus, string> = {
  none: "bg-stone-100 text-stone-600",
  pending: "bg-amber-100 text-amber-700",
  signed: "bg-emerald-100 text-emerald-700",
  completed: "bg-blue-100 text-blue-700",
}

const contractStatusLabels: Record<ContractStatus, string> = {
  none: "No Contract",
  pending: "Pending",
  signed: "Signed",
  completed: "Completed",
}

export const SavedVendorCard = ({ savedVendor }: SavedVendorCardProps) => {
  const [notes, setNotes] = useState(savedVendor.notes ?? "")
  const [paymentSchedule, setPaymentSchedule] = useState(
    savedVendor.paymentSchedule ?? ""
  )
  const [contractStatus, setContractStatus] = useState<ContractStatus>(
    savedVendor.contractStatus
  )
  const [isPending, startTransition] = useTransition()
  const [hasChanges, setHasChanges] = useState(false)

  const handleSave = () => {
    startTransition(async () => {
      try {
        await updateSavedVendor(savedVendor.id, {
          notes: notes || null,
          contract_status: contractStatus,
          payment_schedule: paymentSchedule || null,
        })
        setHasChanges(false)
        toast.success("Vendor details updated")
      } catch {
        toast.error("Failed to update vendor details")
      }
    })
  }

  const handleUnsave = () => {
    startTransition(async () => {
      try {
        await unsaveVendor(savedVendor.vendorId)
        toast.success("Vendor removed from your list")
      } catch {
        toast.error("Failed to remove vendor")
      }
    })
  }

  const handleFieldChange = <T,>(
    setter: (val: T) => void,
    value: T
  ) => {
    setter(value)
    setHasChanges(true)
  }

  const numRating = parseFloat(savedVendor.vendorRating ?? "0")

  return (
    <Card className="gap-0 overflow-hidden py-0">
      <CardHeader className="bg-stone-50 px-5 py-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <CardTitle className="flex items-center gap-2 text-lg">
              {savedVendor.vendorName}
              <Badge
                variant="secondary"
                className={contractStatusStyles[contractStatus]}
              >
                {contractStatusLabels[contractStatus]}
              </Badge>
            </CardTitle>
            <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-stone-500">
              {savedVendor.categoryName && (
                <Badge variant="outline" className="text-xs">
                  {savedVendor.categoryName}
                </Badge>
              )}
              {savedVendor.vendorLocation && (
                <span className="flex items-center gap-1">
                  <MapPin className="size-3.5" aria-hidden="true" />
                  {savedVendor.vendorLocation}
                </span>
              )}
              {numRating > 0 && (
                <span className="flex items-center gap-1">
                  <Star
                    className="size-3.5 fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                  {numRating.toFixed(1)}
                </span>
              )}
            </div>
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="shrink-0 text-red-500 hover:bg-red-50 hover:text-red-600"
            onClick={handleUnsave}
            disabled={isPending}
            aria-label={`Remove ${savedVendor.vendorName} from saved vendors`}
          >
            <Trash2 className="mr-1 size-4" />
            Remove
          </Button>
        </div>

        {(savedVendor.vendorContactEmail ||
          savedVendor.vendorContactPhone ||
          savedVendor.vendorWebsite) && (
          <div className="mt-2 flex flex-wrap gap-3 text-xs text-stone-500">
            {savedVendor.vendorContactEmail && (
              <a
                href={`mailto:${savedVendor.vendorContactEmail}`}
                className="flex items-center gap-1 hover:text-stone-700"
                aria-label={`Email ${savedVendor.vendorName}`}
              >
                <Mail className="size-3" aria-hidden="true" />
                {savedVendor.vendorContactEmail}
              </a>
            )}
            {savedVendor.vendorContactPhone && (
              <a
                href={`tel:${savedVendor.vendorContactPhone}`}
                className="flex items-center gap-1 hover:text-stone-700"
                aria-label={`Call ${savedVendor.vendorName}`}
              >
                <Phone className="size-3" aria-hidden="true" />
                {savedVendor.vendorContactPhone}
              </a>
            )}
            {savedVendor.vendorWebsite && (
              <a
                href={savedVendor.vendorWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-stone-700"
                aria-label={`Visit ${savedVendor.vendorName} website`}
              >
                <ExternalLink className="size-3" aria-hidden="true" />
                Website
              </a>
            )}
          </div>
        )}
      </CardHeader>

      <Separator />

      <CardContent className="space-y-4 p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor={`contract-${savedVendor.id}`} className="flex items-center gap-1.5 text-sm">
              <FileText className="size-3.5" aria-hidden="true" />
              Contract Status
            </Label>
            <Select
              value={contractStatus}
              onValueChange={(val) =>
                handleFieldChange(setContractStatus, val as ContractStatus)
              }
            >
              <SelectTrigger
                id={`contract-${savedVendor.id}`}
                className="w-full"
                aria-label="Contract status"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No Contract</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="signed">Signed</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor={`payment-${savedVendor.id}`}>Payment Schedule</Label>
            <Input
              id={`payment-${savedVendor.id}`}
              placeholder="e.g. 50% deposit, 50% on day"
              value={paymentSchedule}
              onChange={(e) =>
                handleFieldChange(setPaymentSchedule, e.target.value)
              }
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor={`notes-${savedVendor.id}`}>Notes</Label>
          <Textarea
            id={`notes-${savedVendor.id}`}
            placeholder="Add notes about this vendor..."
            className="resize-none"
            rows={3}
            value={notes}
            onChange={(e) => handleFieldChange(setNotes, e.target.value)}
          />
        </div>

        {hasChanges && (
          <div className="flex justify-end">
            <Button
              size="sm"
              onClick={handleSave}
              disabled={isPending}
            >
              {isPending ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
