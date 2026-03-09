import { useEffect } from "react"
import { useLocation, useNavigate } from "react-router"

type OnboardingGuardProps = {
  children: React.ReactNode
}

export const OnboardingGuard = ({ children }: OnboardingGuardProps) => {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const segment = pathname.split("/").filter(Boolean)[0] ?? null

  useEffect(() => {
    if (segment !== "onboarding") {
      navigate("/onboarding", { replace: true })
    }
  }, [segment, navigate])

  if (segment !== "onboarding") {
    return null
  }

  return <>{children}</>
}
