import { useEffect, useState } from "react"
import { Outlet, useNavigate, useLocation } from "react-router"
import { Loader2 } from "lucide-react"
import { useAuth } from "@/src/hooks/use-auth"
import { getCurrentUser, upsertUser } from "@/src/lib/api/users"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"

const DashboardLayout = () => {
  const { user: authUser, loading: authLoading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [dbUser, setDbUser] = useState<Record<string, unknown> | null>(null)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    if (authLoading) return

    if (!authUser) {
      navigate("/login", { replace: true })
      return
    }

    const initUser = async () => {
      try {
        await upsertUser({
          id: authUser.id,
          email: authUser.email ?? "",
          name:
            authUser.user_metadata?.full_name ??
            authUser.user_metadata?.name ??
            null,
          avatar_url:
            authUser.user_metadata?.avatar_url ??
            authUser.user_metadata?.picture ??
            null,
        })
      } catch {
        // upsert may fail; continue
      }

      try {
        const user = await getCurrentUser()
        setDbUser(user)

        if (user && !user.has_onboarded && location.pathname !== "/onboarding") {
          navigate("/onboarding", { replace: true })
        }
      } catch {
        // db read may fail
      }

      setIsReady(true)
    }

    initUser()
  }, [authUser, authLoading, navigate, location.pathname])

  if (authLoading || !isReady) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="size-8 animate-spin text-primary" aria-hidden="true" />
      </div>
    )
  }

  const serializedUser = {
    name:
      (dbUser?.name as string) ??
      authUser?.user_metadata?.full_name ??
      authUser?.user_metadata?.name ??
      authUser?.email ??
      "",
    email: (dbUser?.email as string) ?? authUser?.email ?? "",
    avatarUrl:
      (dbUser?.avatar_url as string) ??
      authUser?.user_metadata?.avatar_url ??
      authUser?.user_metadata?.picture ??
      null,
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar user={serializedUser} />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header user={serializedUser} />
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout
