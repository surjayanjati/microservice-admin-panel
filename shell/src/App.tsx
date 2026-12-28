import { useEffect } from 'react'
import {
  ACCESS_TOKEN_KEY,
  getStorageItem,
  loginThunk,
  useAppDispatch,
  useAppSelector,
} from '@flexmantra/store'
import PageLoader from './modules/PageLoader.tsx'
import { AppRouter } from './routes/appRouter.tsx'

export function App() {
  const dispatch = useAppDispatch()
  const authState = useAppSelector((s) => s.auth.state)

  useEffect(() => {
    if (authState === 'idle') {
      const token = getStorageItem<string>(ACCESS_TOKEN_KEY)
      dispatch(loginThunk({ endpoint: '/api/v1/auth/me', payload: { token } }))
    }
  }, [authState, dispatch])

  if (authState === 'idle' || authState === 'pending') {
    return <PageLoader />
  }

  return <AppRouter />
}

export default App
