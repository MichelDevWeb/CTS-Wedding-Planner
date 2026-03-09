import { useEffect } from "react"
import { useQuery } from "@tanstack/react-query"
import { Loader2 } from "lucide-react"
import { getTemplates } from "@/src/lib/api/invitations"
import { TemplatesGalleryClient } from "@/components/invitations/templates-gallery-client"

const TemplatesPage = () => {
  useEffect(() => {
    document.title = "Invitation Templates — CTS Wedding Planner"
  }, [])

  const { data: templates = [], isLoading } = useQuery({
    queryKey: ["invitation-templates"],
    queryFn: () => getTemplates(),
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
          Choose a Template
        </h1>
        <p className="text-stone-500">
          Select a beautiful template to start designing your wedding invitation.
        </p>
      </div>
      <TemplatesGalleryClient templates={templates} />
    </div>
  )
}

export default TemplatesPage
