import { useState } from "react"
import { useNavigate } from "react-router"
import { Heart, ArrowLeft, ArrowRight, Sparkles } from "lucide-react"
import { useQueryClient } from "@tanstack/react-query"
import { createWeddingProfile } from "@/src/lib/api/wedding-profiles"
import { updateUserOnboarded } from "@/src/lib/api/users"
import { useAuth } from "@/src/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import type { WeddingStyle } from "@/types"

const STEPS = [
  "Partner Names",
  "Wedding Date",
  "Guest Count & Budget",
  "Wedding Style",
] as const

const WEDDING_STYLES: {
  value: WeddingStyle
  label: string
  emoji: string
  description: string
}[] = [
  { value: "classic", label: "Classic", emoji: "🏛️", description: "Timeless elegance" },
  { value: "rustic", label: "Rustic", emoji: "🌾", description: "Natural charm" },
  { value: "modern", label: "Modern", emoji: "✨", description: "Contemporary chic" },
  { value: "garden", label: "Garden", emoji: "🌸", description: "Floral beauty" },
  { value: "beach", label: "Beach", emoji: "🏖️", description: "Seaside romance" },
  { value: "destination", label: "Destination", emoji: "✈️", description: "Adventure awaits" },
  { value: "minimalist", label: "Minimalist", emoji: "🤍", description: "Less is more" },
  { value: "bohemian", label: "Bohemian", emoji: "🌿", description: "Free spirited" },
  {
    value: "traditional_vietnamese",
    label: "Traditional Vietnamese",
    emoji: "🏮",
    description: "Cultural heritage",
  },
]

const OnboardingPage = () => {
  const navigate = useNavigate()
  const { user } = useAuth()
  const queryClient = useQueryClient()
  const [isPending, setIsPending] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [error, setError] = useState("")

  const [formState, setFormState] = useState({
    partner1Name: "",
    partner2Name: "",
    weddingDate: "",
    guestCountEstimate: "",
    budgetTotal: "",
    style: "classic" as WeddingStyle,
  })

  const progress = ((currentStep + 1) / STEPS.length) * 100

  const handleChange = (field: string, value: string) => {
    setFormState((prev) => ({ ...prev, [field]: value }))
    setError("")
  }

  const handleNext = () => {
    if (currentStep === 0) {
      if (!formState.partner1Name.trim() || !formState.partner2Name.trim()) {
        setError("Both partner names are required")
        return
      }
    }
    setCurrentStep((prev) => Math.min(prev + 1, STEPS.length - 1))
  }

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0))
    setError("")
  }

  const handleSubmit = async () => {
    setIsPending(true)
    try {
      await createWeddingProfile({
        partner1_name: formState.partner1Name,
        partner2_name: formState.partner2Name,
        wedding_date: formState.weddingDate || null,
        budget_total: formState.budgetTotal || "0",
        guest_count_estimate: formState.guestCountEstimate
          ? parseInt(formState.guestCountEstimate)
          : 0,
        style: formState.style,
      })

      if (user) {
        await updateUserOnboarded(user.id, true)
      }

      await queryClient.invalidateQueries({ queryKey: ["wedding-profile"] })
      navigate("/dashboard")
    } catch {
      setError("Something went wrong. Please try again.")
    } finally {
      setIsPending(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && currentStep < STEPS.length - 1) {
      handleNext()
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-amber-100">
            <Heart className="size-6 text-amber-600" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-bold text-stone-800">
            Let&apos;s Plan Your Wedding
          </h1>
          <p className="mt-1 text-sm text-stone-500">
            Step {currentStep + 1} of {STEPS.length}: {STEPS[currentStep]}
          </p>
        </div>

        <Progress
          value={progress}
          className="mb-6 bg-stone-200"
          aria-label={`Onboarding progress: step ${currentStep + 1} of ${STEPS.length}`}
        />

        <Card className="border-stone-200" onKeyDown={handleKeyDown}>
          <CardContent className="pt-6">
            {currentStep === 0 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="partner1Name">Partner 1 Name</Label>
                  <Input
                    id="partner1Name"
                    placeholder="Enter first partner's name"
                    value={formState.partner1Name}
                    onChange={(e) => handleChange("partner1Name", e.target.value)}
                    aria-required="true"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="partner2Name">Partner 2 Name</Label>
                  <Input
                    id="partner2Name"
                    placeholder="Enter second partner's name"
                    value={formState.partner2Name}
                    onChange={(e) => handleChange("partner2Name", e.target.value)}
                    aria-required="true"
                  />
                </div>
              </div>
            )}

            {currentStep === 1 && (
              <div className="space-y-2">
                <Label htmlFor="weddingDate">Wedding Date</Label>
                <Input
                  id="weddingDate"
                  type="date"
                  value={formState.weddingDate}
                  onChange={(e) => handleChange("weddingDate", e.target.value)}
                  aria-label="Select your wedding date"
                />
                <p className="text-xs text-stone-500">
                  You can always change this later
                </p>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="guestCountEstimate">Estimated Guest Count</Label>
                  <Input
                    id="guestCountEstimate"
                    type="number"
                    min="0"
                    placeholder="e.g. 150"
                    value={formState.guestCountEstimate}
                    onChange={(e) => handleChange("guestCountEstimate", e.target.value)}
                    aria-label="Estimated number of guests"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="budgetTotal">Total Budget ($)</Label>
                  <Input
                    id="budgetTotal"
                    type="number"
                    min="0"
                    placeholder="e.g. 30000"
                    value={formState.budgetTotal}
                    onChange={(e) => handleChange("budgetTotal", e.target.value)}
                    aria-label="Total wedding budget in dollars"
                  />
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-3">
                <Label>Wedding Style</Label>
                <div className="grid grid-cols-3 gap-2">
                  {WEDDING_STYLES.map((style) => (
                    <button
                      key={style.value}
                      type="button"
                      onClick={() => handleChange("style", style.value)}
                      tabIndex={0}
                      aria-label={`Select ${style.label} style`}
                      aria-pressed={formState.style === style.value}
                      className={cn(
                        "flex flex-col items-center gap-1 rounded-lg border-2 p-3 text-center transition-all",
                        formState.style === style.value
                          ? "border-amber-500 bg-amber-50"
                          : "border-stone-200 hover:border-stone-300 hover:bg-stone-50"
                      )}
                    >
                      <span className="text-2xl" aria-hidden="true">
                        {style.emoji}
                      </span>
                      <span className="text-xs font-medium text-stone-700">
                        {style.label}
                      </span>
                      <span className="text-[10px] text-stone-500">
                        {style.description}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {error && (
              <p className="mt-4 text-sm text-red-600" role="alert">
                {error}
              </p>
            )}

            <div className="mt-6 flex items-center justify-between">
              <Button
                type="button"
                variant="ghost"
                onClick={handleBack}
                disabled={currentStep === 0}
                aria-label="Go to previous step"
                className="gap-1"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back
              </Button>

              {currentStep < STEPS.length - 1 ? (
                <Button
                  type="button"
                  onClick={handleNext}
                  className="gap-1 bg-amber-600 hover:bg-amber-700"
                  aria-label="Go to next step"
                >
                  Next
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isPending}
                  className="gap-1 bg-amber-600 hover:bg-amber-700"
                  aria-label="Complete setup"
                >
                  {isPending ? (
                    "Saving..."
                  ) : (
                    <>
                      <Sparkles className="size-4" aria-hidden="true" />
                      Complete Setup
                    </>
                  )}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default OnboardingPage
