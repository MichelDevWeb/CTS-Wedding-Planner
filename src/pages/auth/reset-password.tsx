import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { ArrowLeft, CheckCircle2, Loader2, ShieldCheck } from "lucide-react"
import {
  resetPasswordSchema,
  type ResetPasswordInput,
} from "@/lib/validators/auth"
import { supabase } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

const ResetPasswordPage = () => {
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [isValidSession, setIsValidSession] = useState<boolean | null>(null)

  const form = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema) as never,
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  })

  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      setIsValidSession(!!session)
    }

    checkSession()
  }, [])

  const handleSubmit = async (values: ResetPasswordInput) => {
    setIsLoading(true)
    setError(null)

    try {
      const { error: updateError } = await supabase.auth.updateUser({
        password: values.password,
      })

      if (updateError) {
        setError(updateError.message)
        return
      }

      setIsSuccess(true)

      await supabase.auth.signOut()

      setTimeout(() => {
        navigate("/login")
      }, 3000)
    } catch {
      setError("An unexpected error occurred. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  if (isValidSession === null) {
    return (
      <div className="flex flex-col items-center gap-4">
        <Loader2
          className="size-8 animate-spin text-primary"
          aria-hidden="true"
        />
        <p className="text-sm text-muted-foreground">Verifying your reset link...</p>
      </div>
    )
  }

  if (!isValidSession) {
    return (
      <div className="flex flex-col items-center gap-6 text-center">
        <div className="flex size-16 items-center justify-center rounded-full bg-destructive/10">
          <ShieldCheck className="size-8 text-destructive" aria-hidden="true" />
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground">
            Invalid or expired link
          </h2>
          <p className="text-sm text-muted-foreground">
            This password reset link is invalid or has expired. Please request a
            new one.
          </p>
        </div>
        <Link
          to="/forgot-password"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80"
          tabIndex={0}
        >
          Request a new reset link
        </Link>
      </div>
    )
  }

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center gap-6 text-center">
        <div className="flex size-16 items-center justify-center rounded-full bg-green-100">
          <CheckCircle2
            className="size-8 text-green-600"
            aria-hidden="true"
          />
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground">
            Password updated
          </h2>
          <p className="text-sm text-muted-foreground">
            Your password has been successfully reset. You&apos;ll be redirected
            to the login page shortly.
          </p>
        </div>
        <Link
          to="/login"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80"
          tabIndex={0}
        >
          Go to login now
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground">
          Set new password
        </h2>
        <p className="text-sm text-muted-foreground">
          Enter your new password below. Make sure it&apos;s at least 6
          characters.
        </p>
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleSubmit)}
          className="flex flex-col gap-4"
          noValidate
        >
          {error && (
            <div
              className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
              role="alert"
              aria-live="polite"
            >
              {error}
            </div>
          )}

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>New password</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="Enter new password"
                    autoComplete="new-password"
                    disabled={isLoading}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Confirm new password</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="Confirm new password"
                    autoComplete="new-password"
                    disabled={isLoading}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            disabled={isLoading}
            className="mt-2 w-full"
            aria-label="Update your password"
          >
            {isLoading && (
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            )}
            Update password
          </Button>
        </form>
      </Form>

      <Link
        to="/login"
        className="inline-flex items-center justify-center gap-2 text-sm font-medium text-primary hover:text-primary/80"
        tabIndex={0}
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to login
      </Link>
    </div>
  )
}

export default ResetPasswordPage
