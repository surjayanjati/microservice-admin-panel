import { memo } from 'react'
import { Box, CircularProgress } from '@mui/material'

export interface LoaderProps {
  size?: number
  p?: number
}

export function Loader({ size = 24, p = 3 }: LoaderProps) {
  return (
    <Box
      sx={{
        p,
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <CircularProgress size={size} />
    </Box>
  )
}

export default memo(Loader)
