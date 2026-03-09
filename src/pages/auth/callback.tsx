import { useEffect, useState } from "react"
import { useNavigate, useSearchParams } from "react-router"
import { Loader2 } from "lucide-react"
import { supabase } from "@/lib/supabase/client"

const AuthCallbackPage = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const handleCallback = async () => {
      const code = searchParams.get("code")
      const type = searchParams.get("type")
      const next = searchParams.get("next") ?? "/dashboard"

      if (code) {
        const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code)

        if (exchangeError) {
          setError("Authentication failed. Please try again.")
          return
        }

        if (type === "recovery") {
          navigate("/reset-password", { replace: true })
          return
        }

        navigate(next, { replace: true })
        return
      }

      const hashParams = new URLSearchParams(window.location.hash.substring(1))
      const accessToken = hashParams.get("access_token")
      const refreshToken = hashParams.get("refresh_token")
      const callbackType = hashParams.get("type")

      if (accessToken && refreshToken) {
        const { error: sessionError } = await supabase.auth.setSession({
          access_token: accessToken,
          refresh_token: refreshToken,
        })

        if (sessionError) {
          setError("Authentication failed. Please try again.")
          return
        }

        if (callbackType === "recovery") {
          navigate("/reset-password", { replace: true })
          return
        }

        navigate("/dashboard", { replace: true })
        return
      }

      navigate("/login?error=missing_code", { replace: true })
    }

    handleCallback()
  }, [navigate, searchParams])

  if (error) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4">
        <p className="text-sm text-destructive">{error}</p>
        <a
          href="/login"
          className="text-sm font-medium text-primary hover:text-primary/80"
        >
          Back to login
        </a>
      </div>
    )
  }

  return (
    <div className="flex h-screen flex-col items-center justify-center gap-4">
      <Loader2 className="size-8 animate-spin text-primary" aria-hidden="true" />
      <p className="text-sm text-muted-foreground">Completing sign in...</p>
    </div>
  )
}

export default AuthCallbackPage
