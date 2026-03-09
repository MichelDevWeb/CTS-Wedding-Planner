import { Link } from "react-router"
import {
  CheckSquare,
  Wallet,
  Users,
  Mail,
  Heart,
  ArrowRight,
  Sparkles,
  Star,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const features = [
  {
    icon: CheckSquare,
    title: "Wedding Checklist",
    description:
      "50+ pre-built tasks organized by timeline. Never miss a detail with smart reminders.",
  },
  {
    icon: Wallet,
    title: "Budget Tracker",
    description:
      "Track every expense with visual charts. Stay on top of your spending with payment tracking.",
  },
  {
    icon: Users,
    title: "Guest Management",
    description:
      "Manage your guest list, track RSVPs, handle dietary needs, and create seating charts.",
  },
  {
    icon: Mail,
    title: "Digital Invitations",
    description:
      "Beautiful templates with a drag-and-drop editor. Share via link, QR code, or social media.",
  },
]

const steps = [
  {
    number: "01",
    title: "Create Your Profile",
    description: "Set up your wedding details, date, and budget in minutes.",
  },
  {
    number: "02",
    title: "Plan Everything",
    description:
      "Use our tools to manage your checklist, budget, guests, and vendors.",
  },
  {
    number: "03",
    title: "Celebrate",
    description:
      "Send stunning digital invitations and enjoy your perfectly planned day.",
  },
]

const HomePage = () => {
  return (
    <div className="min-h-screen bg-stone-50">
      <header className="sticky top-0 z-50 border-b border-stone-200 bg-stone-50/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="flex items-center gap-2"
            aria-label="CTS Wedding Planner home"
          >
            <Heart className="h-6 w-6 fill-amber-700 text-amber-700" />
            <span className="font-serif text-xl font-bold text-stone-900">
              CTS Wedding
            </span>
          </Link>
          <nav
            className="hidden items-center gap-8 md:flex"
            aria-label="Main navigation"
          >
            <a
              href="#features"
              className="text-sm font-medium text-stone-600 transition-colors hover:text-stone-900"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-sm font-medium text-stone-600 transition-colors hover:text-stone-900"
            >
              How It Works
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link to="/login">Log In</Link>
            </Button>
            <Button
              asChild
              className="bg-amber-700 text-white hover:bg-amber-800"
            >
              <Link to="/register">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden py-24 sm:py-32">
          <div className="absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-amber-100/50 blur-3xl" />
          </div>
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-1.5 text-sm font-medium text-amber-800">
                <Sparkles className="h-4 w-4" />
                Your dream wedding starts here
              </div>
              <h1 className="font-serif text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
                Plan Your Perfect Wedding with Ease
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-stone-600">
                From budget tracking to digital invitations — everything you
                need to plan your dream wedding in one beautiful platform.
                Designed for Vietnamese couples with bilingual support.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button
                  size="lg"
                  asChild
                  className="bg-amber-700 px-8 text-white hover:bg-amber-800"
                >
                  <Link to="/register">
                    Start Planning Free
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="#features">See Features</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-bold text-stone-900 sm:text-4xl">
                Everything You Need
              </h2>
              <p className="mt-4 text-lg text-stone-600">
                Powerful tools to make wedding planning effortless and enjoyable.
              </p>
            </div>
            <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <Card
                  key={feature.title}
                  className="border-stone-200 bg-white transition-shadow hover:shadow-lg"
                >
                  <CardContent className="p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100">
                      <feature.icon className="h-6 w-6 text-amber-700" />
                    </div>
                    <h3 className="text-lg font-semibold text-stone-900">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="bg-stone-100 py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-bold text-stone-900 sm:text-4xl">
                How It Works
              </h2>
              <p className="mt-4 text-lg text-stone-600">
                Get started in three simple steps.
              </p>
            </div>
            <div className="mt-16 grid gap-8 md:grid-cols-3">
              {steps.map((step) => (
                <div key={step.number} className="text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-700 font-serif text-2xl font-bold text-white">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-semibold text-stone-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-stone-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-bold text-stone-900 sm:text-4xl">
                Loved by Couples
              </h2>
              <p className="mt-4 text-lg text-stone-600">
                Join hundreds of couples who planned their perfect wedding with
                us.
              </p>
            </div>
            <div className="mt-16 grid gap-8 md:grid-cols-3">
              {[
                {
                  name: "An & Binh",
                  quote:
                    "CTS Wedding made our planning so much easier. The checklist kept us on track!",
                },
                {
                  name: "Minh & Thao",
                  quote:
                    "The digital invitations were beautiful. Our guests loved them!",
                },
                {
                  name: "Hung & Linh",
                  quote:
                    "Budget tracking saved us from overspending. Highly recommend!",
                },
              ].map((testimonial) => (
                <Card
                  key={testimonial.name}
                  className="border-stone-200 bg-white"
                >
                  <CardContent className="p-6">
                    <div className="mb-4 flex gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <p className="text-stone-600 italic">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                    <p className="mt-4 font-semibold text-stone-900">
                      {testimonial.name}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-amber-700 py-24">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <Heart className="mx-auto mb-6 h-12 w-12 text-amber-200" />
            <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl">
              Start Planning Your Dream Wedding Today
            </h2>
            <p className="mt-4 text-lg text-amber-100">
              Free to get started. No credit card required.
            </p>
            <Button
              size="lg"
              asChild
              className="mt-8 bg-white px-8 text-amber-700 hover:bg-amber-50"
            >
              <Link to="/register">
                Create Free Account
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-stone-50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2">
              <Heart className="h-5 w-5 fill-amber-700 text-amber-700" />
              <span className="font-serif font-semibold text-stone-900">
                CTS Wedding Planner
              </span>
            </div>
            <p className="text-sm text-stone-500">
              &copy; {new Date().getFullYear()} CTS Wedding Planner. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default HomePage
