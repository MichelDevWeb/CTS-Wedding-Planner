import { useEffect, useState } from "react"
import { CalendarHeart } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type CountdownCardProps = {
  weddingDate: string
}

type TimeLeft = {
  days: number
  hours: number
  minutes: number
}

const calculateTimeLeft = (targetDate: string): TimeLeft => {
  const difference = new Date(targetDate).getTime() - Date.now()

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0 }
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
  }
}

export const CountdownCard = ({ weddingDate }: CountdownCardProps) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(
    calculateTimeLeft(weddingDate)
  )

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(weddingDate))

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(weddingDate))
    }, 60_000)

    return () => clearInterval(timer)
  }, [weddingDate])

  const formattedDate = new Date(weddingDate).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <Card className="border-amber-200 bg-linear-to-br from-amber-50 to-stone-50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-stone-700">
          <CalendarHeart className="size-5 text-amber-600" aria-hidden="true" />
          Wedding Countdown
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div
          className="flex items-center justify-around"
          role="timer"
          aria-label={`${timeLeft.days} days, ${timeLeft.hours} hours, ${timeLeft.minutes} minutes until your wedding`}
        >
          <div className="flex flex-col items-center">
            <span className="text-4xl font-bold text-amber-700">
              {timeLeft.days}
            </span>
            <span className="text-xs font-medium uppercase tracking-wider text-stone-500">
              Days
            </span>
          </div>
          <span className="text-2xl font-light text-stone-300" aria-hidden="true">
            :
          </span>
          <div className="flex flex-col items-center">
            <span className="text-4xl font-bold text-amber-700">
              {timeLeft.hours}
            </span>
            <span className="text-xs font-medium uppercase tracking-wider text-stone-500">
              Hours
            </span>
          </div>
          <span className="text-2xl font-light text-stone-300" aria-hidden="true">
            :
          </span>
          <div className="flex flex-col items-center">
            <span className="text-4xl font-bold text-amber-700">
              {timeLeft.minutes}
            </span>
            <span className="text-xs font-medium uppercase tracking-wider text-stone-500">
              Minutes
            </span>
          </div>
        </div>
        <p className="mt-4 text-center text-sm text-stone-500">
          {formattedDate}
        </p>
      </CardContent>
    </Card>
  )
}
