import type { ReactNode } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { PageLoader } from '@flexmantra/ui-theme'
import { useAppSelector } from '../index.js'

export interface RouteGuardProps {
  redirectTo?: string
  fallback?: ReactNode
}

export function ProtectedRoute({
  redirectTo = '/login',
  fallback = <PageLoader />,
}: RouteGuardProps) {
  const { isAuthenticated, state } = useAppSelector((s) => s.auth)

  if (state === 'idle' || state === 'pending') {
    return <>{fallback}</>
  }

  return isAuthenticated ? <Outlet /> : <Navigate to={redirectTo} replace />
}

export function PublicOnlyRoute({
  redirectTo = '/dashboard',
  fallback = <PageLoader />,
}: RouteGuardProps) {
  const { isAuthenticated, state } = useAppSelector((s) => s.auth)

  if (state === 'idle' || state === 'pending') {
    return <>{fallback}</>
  }

  return isAuthenticated ? <Navigate to={redirectTo} replace /> : <Outlet />
}
