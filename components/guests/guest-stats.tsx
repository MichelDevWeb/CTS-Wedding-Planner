import { Users, CheckCircle2, Clock, XCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

type GuestStatsProps = {
  total: number
  confirmed: number
  pending: number
  declined: number
}

const stats = [
  {
    key: "total" as const,
    label: "Total Invited",
    icon: Users,
    bg: "bg-stone-100",
    text: "text-stone-700",
    iconColor: "text-stone-500",
  },
  {
    key: "confirmed" as const,
    label: "Confirmed",
    icon: CheckCircle2,
    bg: "bg-emerald-100",
    text: "text-emerald-700",
    iconColor: "text-emerald-500",
  },
  {
    key: "pending" as const,
    label: "Pending",
    icon: Clock,
    bg: "bg-amber-100",
    text: "text-amber-700",
    iconColor: "text-amber-500",
  },
  {
    key: "declined" as const,
    label: "Declined",
    icon: XCircle,
    bg: "bg-red-100",
    text: "text-red-700",
    iconColor: "text-red-500",
  },
]

export const GuestStats = ({ total, confirmed, pending, declined }: GuestStatsProps) => {
  const counts = { total, confirmed, pending, declined }

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.key} className="gap-0 py-4">
            <CardContent className="flex items-center gap-3">
              <div
                className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${stat.bg}`}
                aria-hidden="true"
              >
                <Icon className={`size-5 ${stat.iconColor}`} />
              </div>
              <div>
                <p className="text-sm font-medium text-stone-500">{stat.label}</p>
                <p className={`text-2xl font-bold ${stat.text}`}>
                  {counts[stat.key]}
                </p>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
