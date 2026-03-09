import { useState } from "react"
import { supabase } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Chrome, Facebook, Loader2 } from "lucide-react"

type OAuthProvider = "google" | "facebook"

export const OAuthButtons = () => {
  const [loadingProvider, setLoadingProvider] = useState<OAuthProvider | null>(
    null
  )

  const handleOAuthLogin = async (provider: OAuthProvider) => {
    setLoadingProvider(provider)

    try {
      await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      })
    } catch {
      setLoadingProvider(null)
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <Button
        type="button"
        variant="outline"
        className="w-full"
        disabled={loadingProvider !== null}
        onClick={() => handleOAuthLogin("google")}
        aria-label="Continue with Google"
      >
        {loadingProvider === "google" ? (
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <Chrome className="size-4" aria-hidden="true" />
        )}
        Continue with Google
      </Button>

      <Button
        type="button"
        variant="outline"
        className="w-full"
        disabled={loadingProvider !== null}
        onClick={() => handleOAuthLogin("facebook")}
        aria-label="Continue with Facebook"
      >
        {loadingProvider === "facebook" ? (
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <Facebook className="size-4" aria-hidden="true" />
        )}
        Continue with Facebook
      </Button>
    </div>
  )
}
