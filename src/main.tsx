import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { RouterProvider } from "react-router"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { Toaster } from "@/components/ui/sonner"
import { AuthProvider } from "@/src/hooks/use-auth"
import { LenisProvider } from "@/src/components/lenis-provider"
import { router } from "@/src/router"
import "./globals.css"

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
})

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <LenisProvider>
          <RouterProvider router={router} />
          <Toaster richColors position="top-right" />
        </LenisProvider>
      </AuthProvider>
    </QueryClientProvider>
  </StrictMode>
)
