import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import PageLoader from '../modules/PageLoader.tsx'
import RemoteErrorBoundary from '../modules/RemoteErrorBoundary.tsx'

const UserFrontendApp = lazy(() => import('userFrontend/App'))

export function AppRouter() {
  return (
    <Routes>
      <Route
        path="/*"
        element={
          <RemoteErrorBoundary serviceName="User Service">
            <Suspense fallback={<PageLoader />}>
              <UserFrontendApp />
            </Suspense>
          </RemoteErrorBoundary>
        }
      />
    </Routes>
  )
}

export default AppRouter
