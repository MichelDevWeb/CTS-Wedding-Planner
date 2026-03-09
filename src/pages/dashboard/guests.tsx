import { useEffect } from "react"
import { useQuery } from "@tanstack/react-query"
import { Loader2 } from "lucide-react"
import { getGuests, getGuestStats } from "@/src/lib/api/guests"
import { GuestStats } from "@/components/guests/guest-stats"
import { GuestTable } from "@/components/guests/guest-table"

const GuestsPage = () => {
  useEffect(() => {
    document.title = "Guest List — CTS Wedding Planner"
  }, [])

  const { data: guestList = [], isLoading } = useQuery({
    queryKey: ["guests"],
    queryFn: getGuests,
  })

  const { data: stats } = useQuery({
    queryKey: ["guest-stats"],
    queryFn: getGuestStats,
  })

  if (isLoading) {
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
          Guest List
        </h1>
        <p className="text-stone-500">
          Manage your wedding guests, track RSVPs, and organize seating.
        </p>
      </div>

      <GuestStats
        total={stats?.total ?? 0}
        confirmed={stats?.confirmed ?? 0}
        pending={stats?.pending ?? 0}
        declined={stats?.declined ?? 0}
      />

      <GuestTable guests={guestList} />
    </div>
  )
}

export default GuestsPage
