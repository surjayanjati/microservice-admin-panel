import { memo, type ReactNode } from 'react'
import { Box, Stack, Typography } from '@mui/material'

export interface EmptyStateProps {
  message?: string
  description?: string
  icon?: ReactNode
  p?: number
}

export function EmptyState({
  message = 'No Data',
  description,
  icon,
  p = 3,
}: EmptyStateProps) {
  return (
    <Box
      sx={{
        p,
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}
    >
      <Stack spacing={0.75} sx={{ alignItems: 'center' }}>
        {icon}
        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
          {message}
        </Typography>
        {description && (
          <Typography variant="caption" color="text.secondary">
            {description}
          </Typography>
        )}
      </Stack>
    </Box>
  )
}

export default memo(EmptyState)
