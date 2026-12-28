import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { ProtectedRoute, PublicOnlyRoute } from '@flexmantra/store'
import { PageLoader } from '@flexmantra/ui-theme'

const GetStarted = lazy(() => import('../pages/getstarted/getstarted'))
const Login = lazy(() => import('../pages/login/login'))
const VerifyOtp = lazy(() => import('../pages/verify-otp/verifyOtp'))
const Dashboard = lazy(() => import('../pages/dashboard/dashboard'))

export function AppRouter() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<PublicOnlyRoute />}>
          <Route path="/" element={<GetStarted />} />
          <Route path="/login" element={<Login />} />
          <Route path="/verify-otp" element={<VerifyOtp />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  )
}
