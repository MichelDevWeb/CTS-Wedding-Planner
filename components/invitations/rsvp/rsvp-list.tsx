import { format } from "date-fns"
import {
  CheckCircle2,
  XCircle,
  Users,
  UserCheck,
  UserX,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type RSVPResponse = {
  id: string
  guestName: string
  attending: boolean | null
  plusOne: boolean | null
  dietary: string | null
  message: string | null
  createdAt: string
}

type RSVPListProps = {
  responses: RSVPResponse[]
}

export const RSVPList = ({ responses }: RSVPListProps) => {
  const totalResponses = responses.length
  const attendingCount = responses.filter((r) => r.attending).length
  const notAttendingCount = responses.filter((r) => r.attending === false).length

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Card className="border-stone-200">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-stone-600">
              <Users className="size-4 text-amber-600" aria-hidden="true" />
              Total Responses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-stone-800">
              {totalResponses}
            </p>
          </CardContent>
        </Card>

        <Card className="border-stone-200">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-stone-600">
              <UserCheck
                className="size-4 text-emerald-600"
                aria-hidden="true"
              />
              Attending
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-emerald-600">
              {attendingCount}
            </p>
          </CardContent>
        </Card>

        <Card className="border-stone-200">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-stone-600">
              <UserX className="size-4 text-stone-500" aria-hidden="true" />
              Not Attending
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-stone-500">
              {notAttendingCount}
            </p>
          </CardContent>
        </Card>
      </div>

      {responses.length === 0 ? (
        <div className="rounded-lg border border-dashed border-stone-300 py-12 text-center">
          <Users className="mx-auto size-10 text-stone-300" aria-hidden="true" />
          <p className="mt-3 text-sm font-medium text-stone-500">
            No RSVP responses yet
          </p>
          <p className="mt-1 text-xs text-stone-400">
            Share your invitation to start receiving responses.
          </p>
        </div>
      ) : (
        <div className="rounded-lg border border-stone-200">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Guest Name</TableHead>
                <TableHead>Attending</TableHead>
                <TableHead>Plus One</TableHead>
                <TableHead className="hidden md:table-cell">Dietary</TableHead>
                <TableHead className="hidden lg:table-cell">Message</TableHead>
                <TableHead className="hidden sm:table-cell">Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {responses.map((response) => (
                <TableRow key={response.id}>
                  <TableCell className="font-medium text-stone-800">
                    {response.guestName}
                  </TableCell>
                  <TableCell>
                    {response.attending ? (
                      <Badge className="bg-emerald-100 text-emerald-700">
                        <CheckCircle2 className="mr-1 size-3" aria-hidden="true" />
                        Yes
                      </Badge>
                    ) : (
                      <Badge className="bg-stone-100 text-stone-600">
                        <XCircle className="mr-1 size-3" aria-hidden="true" />
                        No
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    {response.plusOne ? (
                      <Badge variant="secondary" className="text-xs">
                        +1
                      </Badge>
                    ) : (
                      <span className="text-xs text-stone-400">—</span>
                    )}
                  </TableCell>
                  <TableCell className="hidden text-sm text-stone-600 md:table-cell">
                    {response.dietary || "—"}
                  </TableCell>
                  <TableCell className="hidden max-w-[200px] truncate text-sm text-stone-600 lg:table-cell">
                    {response.message || "—"}
                  </TableCell>
                  <TableCell className="hidden text-xs text-stone-500 sm:table-cell">
                    {format(new Date(response.createdAt), "MMM d, yyyy")}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  )
}
