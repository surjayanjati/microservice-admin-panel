import { useEffect } from 'react'
import { Box } from '@mui/material'
import {
  ACCESS_TOKEN_KEY,
  getStorageItem,
  loginThunk,
  useAppDispatch,
  useAppSelector,
} from '@flexmantra/store'
import { AppRouter } from './routes/appRouter.tsx'
import './store/slices/users.slice.ts'
import './store/slices/userData.slice.ts'

export function App() {
  const dispatch = useAppDispatch()
  const authState = useAppSelector((s) => s.auth.state)

  useEffect(() => {
    if (authState === 'idle') {
      const token = getStorageItem<string>(ACCESS_TOKEN_KEY)
      dispatch(loginThunk({ endpoint: '/api/v1/auth/me', payload: { token } }))
    }
  }, [authState, dispatch])

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AppRouter />
    </Box>
  )
}

export default App
