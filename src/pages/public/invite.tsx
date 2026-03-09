import { useEffect } from "react"
import { useParams } from "react-router"
import { useQuery } from "@tanstack/react-query"
import { Loader2 } from "lucide-react"
import { getInvitationBySlug, incrementViewCount } from "@/src/lib/api/invitations"
import { PublicInvitationClient } from "@/components/invitations/public-invitation-client"

const PublicInvitePage = () => {
  const { slug } = useParams<{ slug: string }>()

  const { data: invitation, isLoading, error } = useQuery({
    queryKey: ["public-invitation", slug],
    queryFn: async () => {
      const inv = await getInvitationBySlug(slug!)
      if (inv && inv.status === "published") {
        await incrementViewCount(slug!)
      }
      return inv
    },
    enabled: !!slug,
  })

  useEffect(() => {
    if (invitation) {
      const canvas = invitation.canvas_json as Record<string, unknown>
      const coupleNames = (canvas?.coupleNames as string) ?? "Wedding Invitation"
      document.title = `${coupleNames} — Wedding Invitation`
    }
  }, [invitation])

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="size-8 animate-spin text-primary" aria-hidden="true" />
      </div>
    )
  }

  if (error || !invitation || invitation.status !== "published") {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4">
        <p className="text-lg font-medium text-stone-600">Invitation not found</p>
      </div>
    )
  }

  return <PublicInvitationClient invitation={invitation} />
}

export default PublicInvitePage
