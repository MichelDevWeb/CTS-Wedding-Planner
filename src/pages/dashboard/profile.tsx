import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { Loader2 } from "lucide-react"
import { getWeddingProfile, updateWeddingProfile } from "@/src/lib/api/wedding-profiles"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { WeddingStyle } from "@/types"

const WEDDING_STYLES: { value: WeddingStyle; label: string; emoji: string }[] = [
  { value: "classic", label: "Classic", emoji: "🏛️" },
  { value: "rustic", label: "Rustic", emoji: "🌾" },
  { value: "modern", label: "Modern", emoji: "✨" },
  { value: "garden", label: "Garden", emoji: "🌸" },
  { value: "beach", label: "Beach", emoji: "🏖️" },
  { value: "destination", label: "Destination", emoji: "✈️" },
  { value: "minimalist", label: "Minimalist", emoji: "🤍" },
  { value: "bohemian", label: "Bohemian", emoji: "🌿" },
  { value: "traditional_vietnamese", label: "Traditional Vietnamese", emoji: "🏮" },
]

const ProfilePage = () => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  useEffect(() => {
    document.title = "Wedding Profile — CTS Wedding Planner"
  }, [])

  const { data: profile, isLoading } = useQuery({
    queryKey: ["wedding-profile"],
    queryFn: getWeddingProfile,
  })

  const [isPending, setIsPending] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  const [formState, setFormState] = useState({
    partner1Name: "",
    partner2Name: "",
    weddingDate: "",
    venue: "",
    budgetTotal: "",
    guestCountEstimate: "",
    style: "classic" as string,
  })

  useEffect(() => {
    if (profile) {
      setFormState({
        partner1Name: profile.partner1_name,
        partner2Name: profile.partner2_name,
        weddingDate: profile.wedding_date ?? "",
        venue: profile.venue ?? "",
        budgetTotal: profile.budget_total ?? "0",
        guestCountEstimate: String(profile.guest_count_estimate ?? 0),
        style: profile.style ?? "classic",
      })
    }
  }, [profile])

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <Loader2 className="size-8 animate-spin text-primary" aria-hidden="true" />
      </div>
    )
  }

  if (!profile) {
    navigate("/onboarding", { replace: true })
    return null
  }

  const handleChange = (field: string, value: string) => {
    setFormState((prev) => ({ ...prev, [field]: value }))
    setError("")
    setSuccess(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsPending(true)

    try {
      await updateWeddingProfile({
        partner1_name: formState.partner1Name,
        partner2_name: formState.partner2Name,
        wedding_date: formState.weddingDate || null,
        venue: formState.venue || null,
        budget_total: formState.budgetTotal || "0",
        guest_count_estimate: parseInt(formState.guestCountEstimate) || 0,
        style: formState.style,
      })

      setSuccess(true)
      await queryClient.invalidateQueries({ queryKey: ["wedding-profile"] })
    } catch {
      setError("Something went wrong. Please try again.")
    } finally {
      setIsPending(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-stone-800">Wedding Profile</h1>
        <p className="text-sm text-stone-500">Update your wedding details</p>
      </div>

      <Card className="border-stone-200">
        <CardHeader>
          <CardTitle className="text-stone-700">Wedding Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="partner1Name">Partner 1 Name</Label>
                <Input
                  id="partner1Name"
                  value={formState.partner1Name}
                  onChange={(e) => handleChange("partner1Name", e.target.value)}
                  aria-required="true"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="partner2Name">Partner 2 Name</Label>
                <Input
                  id="partner2Name"
                  value={formState.partner2Name}
                  onChange={(e) => handleChange("partner2Name", e.target.value)}
                  aria-required="true"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="weddingDate">Wedding Date</Label>
                <Input
                  id="weddingDate"
                  type="date"
                  value={formState.weddingDate}
                  onChange={(e) => handleChange("weddingDate", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="venue">Venue</Label>
                <Input
                  id="venue"
                  placeholder="Enter venue name"
                  value={formState.venue}
                  onChange={(e) => handleChange("venue", e.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="budgetTotal">Total Budget ($)</Label>
                <Input
                  id="budgetTotal"
                  type="number"
                  min="0"
                  value={formState.budgetTotal}
                  onChange={(e) => handleChange("budgetTotal", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="guestCountEstimate">Estimated Guests</Label>
                <Input
                  id="guestCountEstimate"
                  type="number"
                  min="0"
                  value={formState.guestCountEstimate}
                  onChange={(e) => handleChange("guestCountEstimate", e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-3">
              <Label>Wedding Style</Label>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5">
                {WEDDING_STYLES.map((style) => (
                  <button
                    key={style.value}
                    type="button"
                    onClick={() => handleChange("style", style.value)}
                    tabIndex={0}
                    aria-label={`Select ${style.label} style`}
                    aria-pressed={formState.style === style.value}
                    className={cn(
                      "flex flex-col items-center gap-1 rounded-lg border-2 p-2.5 transition-all",
                      formState.style === style.value
                        ? "border-amber-500 bg-amber-50"
                        : "border-stone-200 hover:border-stone-300 hover:bg-stone-50"
                    )}
                  >
                    <span className="text-xl" aria-hidden="true">{style.emoji}</span>
                    <span className="text-xs font-medium text-stone-700">{style.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
            {success && <p className="text-sm text-emerald-600" role="status">Profile updated successfully</p>}

            <Button
              type="submit"
              disabled={isPending}
              className="bg-amber-600 hover:bg-amber-700"
              aria-label="Save profile changes"
            >
              {isPending ? "Saving..." : "Save Changes"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default ProfilePage
