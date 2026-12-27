import { Box } from '@mui/material'
import { AppRouter } from './routes/appRouter.tsx'

export function App() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AppRouter />
    </Box>
  )
}

export default App
