"use client"

import { useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import { useAuthStore } from "@/app/store/authStore"
import { LoadingSpinner } from "../common/LoadingSpinner"

interface ProtectedRouteProps {
  children: React.ReactNode
}

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { isAuthenticated, accessToken } = useAuthStore()
  const router = useRouter()
  const pathname = usePathname()

  // Still checking token
  if (accessToken === null && !isAuthenticated) {
    return <LoadingSpinner message="Checking authentication..." />
  }

  // Not authenticated
  if (!isAuthenticated || !accessToken) {
    router.replace(`/login?from=${pathname}`)
    return null
  }

  return <>{children}</>
}