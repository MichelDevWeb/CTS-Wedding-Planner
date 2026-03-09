import { Outlet, Navigate } from "react-router"
import { Heart } from "lucide-react"
import { Loader2 } from "lucide-react"
import { useAuth } from "@/src/hooks/use-auth"

const AuthLayout = () => {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="size-8 animate-spin text-primary" aria-hidden="true" />
      </div>
    )
  }

  if (user) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="relative hidden flex-col items-center justify-center overflow-hidden bg-linear-to-br from-primary via-primary/90 to-secondary lg:flex">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(255,255,255,0.1),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(0,0,0,0.12),transparent_50%)]" />

        <div className="relative z-10 flex flex-col items-center gap-6 px-12 text-center">
          <div className="flex size-20 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm">
            <Heart className="size-10 text-white" aria-hidden="true" />
          </div>
          <h1 className="font-serif text-4xl font-bold tracking-tight text-white">
            CTS Wedding Planner
          </h1>
          <p className="max-w-md text-lg text-white/85">
            Plan your perfect day with ease. From venues to vendors, we help
            bring your dream wedding to life.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-black/20 to-transparent" />
        <div className="absolute -left-8 -top-8 size-64 rounded-full bg-white/5" />
        <div className="absolute -bottom-12 -right-12 size-80 rounded-full bg-white/5" />
        <div className="absolute right-16 top-16 size-24 rounded-full bg-secondary/20" />
      </div>

      <div className="flex items-center justify-center bg-background p-6 sm:p-10">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <Heart className="size-6 text-primary" aria-hidden="true" />
            <span className="font-serif text-xl font-bold text-foreground">
              CTS Wedding Planner
            </span>
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default AuthLayout
