import { Navigate, Outlet, useLocation } from "react-router"
import { Loader2 } from "lucide-react"
import { useAuth } from "@/src/hooks/use-auth"

export const AuthGuard = () => {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="size-8 animate-spin text-primary" aria-hidden="true" />
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return <Outlet />
}
