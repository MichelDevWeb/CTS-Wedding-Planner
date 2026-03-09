import { useEffect } from "react"
import { useQuery } from "@tanstack/react-query"
import { Loader2 } from "lucide-react"
import { getUserInvitations } from "@/src/lib/api/invitations"
import { InvitationsListClient } from "@/components/invitations/invitations-list-client"

const InvitationsPage = () => {
  useEffect(() => {
    document.title = "Invitations — CTS Wedding Planner"
  }, [])

  const { data: invitations = [], isLoading } = useQuery({
    queryKey: ["invitations"],
    queryFn: getUserInvitations,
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
          Invitations
        </h1>
        <p className="text-stone-500">
          Design, publish, and share your wedding invitations.
        </p>
      </div>
      <InvitationsListClient invitations={invitations} />
    </div>
  )
}

export default InvitationsPage
