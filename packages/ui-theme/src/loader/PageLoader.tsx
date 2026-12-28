import { memo } from 'react'
import { Box, CircularProgress } from '@mui/material'

export function PageLoader() {
  return (
    <Box
      sx={{
        height: '100vh',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: '#000000',
      }}
    >
      <CircularProgress sx={{ color: '#ffffff' }} />
    </Box>
  )
}

export default memo(PageLoader)
