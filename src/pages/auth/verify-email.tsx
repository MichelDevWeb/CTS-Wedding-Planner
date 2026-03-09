import { useState } from "react"
import { Link, useSearchParams } from "react-router"
import { ArrowLeft, Loader2, MailCheck, MailOpen } from "lucide-react"
import { supabase } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"

const VerifyEmailPage = () => {
  const [searchParams] = useSearchParams()
  const email = searchParams.get("email") ?? ""
  const [isResending, setIsResending] = useState(false)
  const [resent, setResent] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleResend = async () => {
    if (!email) return

    setIsResending(true)
    setError(null)

    try {
      const { error: resendError } = await supabase.auth.resend({
        type: "signup",
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      })

      if (resendError) {
        setError(resendError.message)
        return
      }

      setResent(true)
    } catch {
      setError("Failed to resend. Please try again.")
    } finally {
      setIsResending(false)
    }
  }

  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <div className="flex size-20 items-center justify-center rounded-full bg-primary/10">
        <MailOpen className="size-10 text-primary" aria-hidden="true" />
      </div>

      <div className="flex flex-col gap-2">
        <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground">
          Check your email
        </h2>
        <p className="text-sm text-muted-foreground">
          We&apos;ve sent a confirmation link to
        </p>
        {email && (
          <p className="text-sm font-semibold text-foreground">{email}</p>
        )}
      </div>

      <div className="w-full rounded-xl border border-border bg-card p-6 text-left">
        <h3 className="mb-3 text-sm font-semibold text-foreground">
          Next steps:
        </h3>
        <ol className="flex flex-col gap-3 text-sm text-muted-foreground">
          <li className="flex items-start gap-3">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
              1
            </span>
            Open your email inbox
          </li>
          <li className="flex items-start gap-3">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
              2
            </span>
            Click the confirmation link in the email
          </li>
          <li className="flex items-start gap-3">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
              3
            </span>
            You&apos;ll be redirected back to start planning
          </li>
        </ol>
      </div>

      {error && (
        <div
          className="w-full rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
          role="alert"
          aria-live="polite"
        >
          {error}
        </div>
      )}

      {resent ? (
        <div className="flex items-center gap-2 text-sm text-green-700">
          <MailCheck className="size-4" aria-hidden="true" />
          Confirmation email resent successfully
        </div>
      ) : (
        <div className="flex flex-col items-center gap-2">
          <p className="text-xs text-muted-foreground">
            Didn&apos;t receive the email? Check your spam folder or
          </p>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={isResending || !email}
            onClick={handleResend}
            className="text-primary hover:text-primary/80"
            aria-label="Resend confirmation email"
          >
            {isResending && (
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            )}
            Resend confirmation email
          </Button>
        </div>
      )}

      <Link
        to="/login"
        className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        tabIndex={0}
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to login
      </Link>
    </div>
  )
}

export default VerifyEmailPage
