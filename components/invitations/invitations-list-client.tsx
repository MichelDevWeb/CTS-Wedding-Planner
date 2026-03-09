import { useState } from "react"
import { Link, useNavigate } from "react-router"
import { format } from "date-fns"
import {
  Edit3,
  Eye,
  Globe,
  Loader2,
  Mail,
  MoreHorizontal,
  Plus,
  Share2,
  Trash2,
} from "lucide-react"
import { toast } from "sonner"
import { useQueryClient } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { ShareDialog } from "@/components/invitations/sharing/share-dialog"
import {
  deleteInvitation,
  publishInvitation,
  updateInvitation,
} from "@/src/lib/api/invitations"
import { cn } from "@/lib/utils"

type Invitation = Record<string, unknown>

type InvitationsListClientProps = {
  invitations: Invitation[]
}

const CATEGORY_GRADIENTS: Record<string, string> = {
  classic: "from-amber-100 to-stone-200",
  floral: "from-pink-100 to-rose-200",
  minimalist: "from-stone-100 to-gray-200",
  modern: "from-slate-200 to-zinc-300",
  vietnamese: "from-red-100 to-amber-200",
  destination: "from-sky-100 to-blue-200",
  bohemian: "from-orange-100 to-amber-200",
}

export const InvitationsListClient = ({
  invitations,
}: InvitationsListClientProps) => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [deleteTarget, setDeleteTarget] = useState<Invitation | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const [shareTarget, setShareTarget] = useState<Invitation | null>(null)

  const handleDelete = async () => {
    if (!deleteTarget) return
    setIsDeleting(true)

    try {
      await deleteInvitation(deleteTarget.id as string)
      toast.success("Invitation deleted")
      setDeleteTarget(null)
      await queryClient.invalidateQueries({ queryKey: ["invitations"] })
    } catch {
      toast.error("Failed to delete invitation")
    } finally {
      setIsDeleting(false)
    }
  }

  const handlePublishToggle = async (invitation: Invitation) => {
    try {
      if (invitation.status === "draft") {
        await publishInvitation(invitation.id as string)
        toast.success("Invitation published")
      } else {
        await updateInvitation(invitation.id as string, { status: "draft" })
        toast.success("Invitation unpublished")
      }
      await queryClient.invalidateQueries({ queryKey: ["invitations"] })
    } catch {
      toast.error("Failed to update invitation status")
    }
  }

  if (invitations.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-xl border border-dashed border-stone-300 py-16 text-center">
        <div className="flex size-16 items-center justify-center rounded-full bg-amber-100">
          <Mail className="size-8 text-amber-600" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-lg font-semibold text-stone-800">
          No invitations yet
        </h2>
        <p className="mt-1 max-w-sm text-sm text-stone-500">
          Create your first wedding invitation by choosing a beautiful template.
        </p>
        <Button asChild className="mt-6 bg-amber-600 hover:bg-amber-700">
          <Link to="/invitations/templates" aria-label="Browse templates">
            <Plus className="size-4" aria-hidden="true" />
            Browse Templates
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <>
      <div className="flex items-center justify-between">
        <p className="text-sm text-stone-500">
          {invitations.length} invitation{invitations.length !== 1 ? "s" : ""}
        </p>
        <Button asChild className="bg-amber-600 hover:bg-amber-700">
          <Link to="/invitations/templates" aria-label="Create new invitation">
            <Plus className="size-4" aria-hidden="true" />
            Create New
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {invitations.map((invitation) => {
          const gradient =
            CATEGORY_GRADIENTS[(invitation.template_category as string) ?? "classic"] ??
            "from-stone-100 to-stone-200"

          return (
            <Card
              key={invitation.id as string}
              className="group overflow-hidden border-stone-200 transition-shadow hover:shadow-md"
            >
              <CardHeader className="p-0">
                <div
                  className={cn(
                    "relative aspect-16/10 bg-linear-to-br",
                    gradient
                  )}
                >
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                    <p className="font-serif text-xs uppercase tracking-widest text-stone-400">
                      Wedding Invitation
                    </p>
                    <p className="mt-2 font-serif text-sm font-semibold text-stone-600">
                      {invitation.title as string}
                    </p>
                  </div>

                  <div className="absolute top-2 right-2">
                    <Badge
                      className={
                        invitation.status === "published"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-stone-100 text-stone-600"
                      }
                    >
                      {invitation.status as string}
                    </Badge>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-4">
                <h3 className="truncate text-sm font-semibold text-stone-800">
                  {invitation.title as string}
                </h3>
                <div className="mt-1 flex items-center gap-3 text-xs text-stone-500">
                  <span className="flex items-center gap-1">
                    <Eye className="size-3" aria-hidden="true" />
                    {(invitation.view_count as number) ?? 0} views
                  </span>
                  <span>
                    {format(new Date(invitation.created_at as string), "MMM d, yyyy")}
                  </span>
                </div>
              </CardContent>

              <CardFooter className="flex items-center justify-between border-t border-stone-100 px-4 py-2">
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    asChild
                    className="h-8 text-xs"
                  >
                    <Link
                      to={`/invitations/editor/${invitation.id}`}
                      aria-label={`Edit ${invitation.title}`}
                    >
                      <Edit3 className="size-3.5" aria-hidden="true" />
                      Edit
                    </Link>
                  </Button>
                  {invitation.status === "published" && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShareTarget(invitation)}
                      className="h-8 text-xs"
                      aria-label={`Share ${invitation.title}`}
                    >
                      <Share2 className="size-3.5" aria-hidden="true" />
                      Share
                    </Button>
                  )}
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-8"
                      aria-label="More actions"
                    >
                      <MoreHorizontal className="size-4" aria-hidden="true" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild>
                      <Link to={`/invitations/editor/${invitation.id}`}>
                        <Edit3 className="size-4" aria-hidden="true" />
                        Edit
                      </Link>
                    </DropdownMenuItem>
                    {invitation.status === "published" && (
                      <DropdownMenuItem asChild>
                        <a
                          href={`/invite/${invitation.slug}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <Eye className="size-4" aria-hidden="true" />
                          Preview
                        </a>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem
                      onClick={() => handlePublishToggle(invitation)}
                    >
                      <Globe className="size-4" aria-hidden="true" />
                      {invitation.status === "draft" ? "Publish" : "Unpublish"}
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      variant="destructive"
                      onClick={() => setDeleteTarget(invitation)}
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </CardFooter>
            </Card>
          )
        })}
      </div>

      <Dialog
        open={!!deleteTarget}
        onOpenChange={() => setDeleteTarget(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Invitation</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete &quot;{deleteTarget?.title as string}&quot;?
              This action cannot be undone. All RSVP responses will also be
              deleted.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting && (
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              )}
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {shareTarget && (
        <ShareDialog
          open={!!shareTarget}
          onOpenChange={() => setShareTarget(null)}
          slug={shareTarget.slug as string}
          title={shareTarget.title as string}
        />
      )}
    </>
  )
}
