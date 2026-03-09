import { useEffect } from "react"
import { useParams, useNavigate } from "react-router"
import { useQuery } from "@tanstack/react-query"
import { Loader2 } from "lucide-react"
import { getInvitationById } from "@/src/lib/api/invitations"
import { EditorClient } from "@/components/invitations/editor-client"

const EditorPage = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  useEffect(() => {
    document.title = "Invitation Editor — CTS Wedding Planner"
  }, [])

  const { data: invitation, isLoading, error } = useQuery({
    queryKey: ["invitation", id],
    queryFn: () => getInvitationById(id!),
    enabled: !!id,
  })

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <Loader2 className="size-8 animate-spin text-primary" aria-hidden="true" />
      </div>
    )
  }

  if (error || !invitation) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4">
        <p className="text-lg font-medium text-stone-600">Invitation not found</p>
        <button
          type="button"
          onClick={() => navigate("/invitations")}
          className="text-sm font-medium text-primary hover:text-primary/80"
        >
          Back to invitations
        </button>
      </div>
    )
  }

  return <EditorClient invitation={invitation} />
}

export default EditorPage
