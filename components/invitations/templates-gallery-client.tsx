import { useState } from "react"
import { useNavigate } from "react-router"
import { Loader2 } from "lucide-react"
import { toast } from "sonner"
import { TemplateCard } from "@/components/invitations/templates/template-card"
import { TemplateFilter } from "@/components/invitations/templates/template-filter"
import { createInvitation } from "@/src/lib/api/invitations"
import { getWeddingProfile } from "@/src/lib/api/wedding-profiles"

type InvitationTemplate = {
  id: string
  name: string
  category: string
  thumbnailUrl: string | null
  canvasJson: unknown
  isPremium: boolean
  sortOrder: number
  createdAt: string
  [key: string]: unknown
}

type TemplatesGalleryClientProps = {
  templates: InvitationTemplate[]
}

export const TemplatesGalleryClient = ({
  templates,
}: TemplatesGalleryClientProps) => {
  const navigate = useNavigate()
  const [activeCategory, setActiveCategory] = useState("all")
  const [isCreating, setIsCreating] = useState(false)

  const filteredTemplates =
    activeCategory === "all"
      ? templates
      : templates.filter((t) => t.category === activeCategory)

  const handleSelectTemplate = async (template: InvitationTemplate) => {
    if (isCreating) return
    setIsCreating(true)

    try {
      const profile = await getWeddingProfile()

      const invitation = await createInvitation({
        title: `${template.name} Invitation`,
        templateId: template.id as string,
        partner1Name: profile?.partner1_name,
        partner2Name: profile?.partner2_name,
        weddingDate: profile?.wedding_date ?? undefined,
        venue: profile?.venue ?? undefined,
      })

      if (invitation) {
        toast.success("Invitation created!")
        navigate(`/invitations/editor/${invitation.id}`)
      }
    } catch {
      toast.error("Failed to create invitation")
    } finally {
      setIsCreating(false)
    }
  }

  return (
    <>
      {isCreating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
          <div className="flex items-center gap-3 rounded-lg bg-white px-6 py-4 shadow-xl">
            <Loader2 className="size-5 animate-spin text-amber-600" aria-hidden="true" />
            <p className="text-sm font-medium text-stone-700">
              Creating your invitation...
            </p>
          </div>
        </div>
      )}

      <TemplateFilter
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      {filteredTemplates.length === 0 ? (
        <div className="rounded-lg border border-dashed border-stone-300 py-12 text-center">
          <p className="text-sm text-stone-500">
            No templates found for this category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredTemplates.map((template) => (
            <TemplateCard
              key={template.id as string}
              template={template}
              onSelect={handleSelectTemplate}
            />
          ))}
        </div>
      )}
    </>
  )
}
