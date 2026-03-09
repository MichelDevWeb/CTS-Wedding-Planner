import { createBrowserRouter } from "react-router"
import { AuthGuard } from "@/src/components/auth-guard"
import AuthLayout from "@/src/layouts/auth-layout"
import DashboardLayout from "@/src/layouts/dashboard-layout"
import PublicLayout from "@/src/layouts/public-layout"

import HomePage from "@/src/pages/home"
import LoginPage from "@/src/pages/auth/login"
import RegisterPage from "@/src/pages/auth/register"
import ForgotPasswordPage from "@/src/pages/auth/forgot-password"
import VerifyEmailPage from "@/src/pages/auth/verify-email"
import ResetPasswordPage from "@/src/pages/auth/reset-password"
import AuthCallbackPage from "@/src/pages/auth/callback"

import DashboardPage from "@/src/pages/dashboard/index"
import OnboardingPage from "@/src/pages/dashboard/onboarding"
import ProfilePage from "@/src/pages/dashboard/profile"
import ChecklistPage from "@/src/pages/dashboard/checklist"
import BudgetPage from "@/src/pages/dashboard/budget"
import GuestsPage from "@/src/pages/dashboard/guests"
import VendorsPage from "@/src/pages/dashboard/vendors"
import MyVendorsPage from "@/src/pages/vendors/my-vendors"
import InvitationsPage from "@/src/pages/invitations/index"
import TemplatesPage from "@/src/pages/invitations/templates"
import EditorPage from "@/src/pages/invitations/editor"

import PublicInvitePage from "@/src/pages/public/invite"

export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <LoginPage /> },
      { path: "/register", element: <RegisterPage /> },
      { path: "/forgot-password", element: <ForgotPasswordPage /> },
      { path: "/verify-email", element: <VerifyEmailPage /> },
      { path: "/reset-password", element: <ResetPasswordPage /> },
    ],
  },
  {
    path: "/auth/callback",
    element: <AuthCallbackPage />,
  },
  {
    element: <AuthGuard />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          { path: "/dashboard", element: <DashboardPage /> },
          { path: "/onboarding", element: <OnboardingPage /> },
          { path: "/profile", element: <ProfilePage /> },
          { path: "/checklist", element: <ChecklistPage /> },
          { path: "/budget", element: <BudgetPage /> },
          { path: "/guests", element: <GuestsPage /> },
          { path: "/vendors", element: <VendorsPage /> },
          { path: "/vendors/my-vendors", element: <MyVendorsPage /> },
          { path: "/invitations", element: <InvitationsPage /> },
          { path: "/invitations/templates", element: <TemplatesPage /> },
          { path: "/invitations/editor/:id", element: <EditorPage /> },
        ],
      },
    ],
  },
  {
    element: <PublicLayout />,
    children: [
      { path: "/invite/:slug", element: <PublicInvitePage /> },
    ],
  },
])
