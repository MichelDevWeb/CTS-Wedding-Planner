import { useEffect } from "react"
import { Link } from "react-router"
import { useQuery } from "@tanstack/react-query"
import { UserPlus, CreditCard, Mail, Heart, Loader2 } from "lucide-react"
import { getWeddingProfile } from "@/src/lib/api/wedding-profiles"
import { supabase } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CountdownCard } from "@/components/dashboard/countdown-card"
import { StatsCards } from "@/components/dashboard/stats-cards"

const DashboardPage = () => {
  useEffect(() => {
    document.title = "Dashboard — CTS Wedding Planner"
  }, [])

  const { data: profile, isLoading: profileLoading } = useQuery({
    queryKey: ["wedding-profile"],
    queryFn: getWeddingProfile,
  })

  const { data: checklistStats } = useQuery({
    queryKey: ["dashboard-checklist-stats"],
    queryFn: async () => {
      const { data } = await supabase
        .from("user_checklist_items")
        .select("is_completed")

      const items = data ?? []
      return {
        total: items.length,
        completed: items.filter((i) => i.is_completed).length,
      }
    },
  })

  const { data: budgetStats } = useQuery({
    queryKey: ["dashboard-budget-stats"],
    queryFn: async () => {
      const { data } = await supabase
        .from("budget_items")
        .select("estimated_cost, actual_cost")

      const items = data ?? []
      return {
        total: Number(profile?.budget_total) || 0,
        spent: items.reduce((sum, i) => sum + (Number(i.actual_cost) || 0), 0),
      }
    },
    enabled: !!profile,
  })

  const { data: guestStats } = useQuery({
    queryKey: ["dashboard-guest-stats"],
    queryFn: async () => {
      const { data } = await supabase
        .from("guests")
        .select("rsvp_status")

      const guests = data ?? []
      return {
        total: guests.length,
        confirmed: guests.filter((g) => g.rsvp_status === "confirmed").length,
        pending: guests.filter((g) => g.rsvp_status === "pending").length,
        declined: guests.filter((g) => g.rsvp_status === "declined").length,
      }
    },
  })

  if (profileLoading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <Loader2 className="size-8 animate-spin text-primary" aria-hidden="true" />
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <Card className="mx-auto max-w-md border-amber-200 bg-linear-to-br from-amber-50 to-stone-50">
          <CardHeader className="text-center">
            <div className="mx-auto mb-2 flex size-12 items-center justify-center rounded-full bg-amber-100">
              <Heart className="size-6 text-amber-600" aria-hidden="true" />
            </div>
            <CardTitle className="text-xl text-stone-800">
              Welcome to CTS Wedding Planner
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="mb-6 text-sm text-stone-600">
              Let&apos;s get started by setting up your wedding profile. This
              will help us personalize your planning experience.
            </p>
            <Button asChild className="bg-amber-600 hover:bg-amber-700">
              <Link to="/onboarding" aria-label="Complete your profile">
                Complete Your Profile
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-stone-800">Dashboard</h1>
        <p className="text-sm text-stone-500">
          Welcome back, {profile.partner1_name} &amp; {profile.partner2_name}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {profile.wedding_date ? (
          <CountdownCard weddingDate={profile.wedding_date} />
        ) : (
          <Card className="border-amber-200 bg-linear-to-br from-amber-50 to-stone-50">
            <CardHeader>
              <CardTitle className="text-stone-700">Wedding Date</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-stone-500">
                No wedding date set yet.
              </p>
              <Button asChild variant="outline" size="sm" className="mt-3">
                <Link to="/profile" aria-label="Set wedding date">
                  Set Date
                </Link>
              </Button>
            </CardContent>
          </Card>
        )}
        <StatsCards
          checklistStats={checklistStats ?? { total: 0, completed: 0 }}
          budgetStats={budgetStats ?? { total: 0, spent: 0 }}
          guestStats={guestStats ?? { total: 0, confirmed: 0, pending: 0, declined: 0 }}
        />
      </div>

      <div>
        <h2 className="mb-3 text-lg font-semibold text-stone-700">
          Quick Actions
        </h2>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="outline" className="gap-2">
            <Link to="/guests" aria-label="Add guest">
              <UserPlus className="size-4" aria-hidden="true" />
              Add Guest
            </Link>
          </Button>
          <Button asChild variant="outline" className="gap-2">
            <Link to="/budget" aria-label="Add budget item">
              <CreditCard className="size-4" aria-hidden="true" />
              Add Budget Item
            </Link>
          </Button>
          <Button asChild variant="outline" className="gap-2">
            <Link to="/invitations" aria-label="Create invitation">
              <Mail className="size-4" aria-hidden="true" />
              Create Invitation
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
