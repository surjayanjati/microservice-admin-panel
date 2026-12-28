import { memo } from 'react'
import { Chip } from '@mui/material'
import { useAppSelector, type RootState } from '@flexmantra/store'

export function UserCountBadge() {
  const count = useAppSelector((state: RootState) => state.users?.list.length ?? 0)

  return (
    <Chip
      label={count}
      size="small"
      variant="outlined"
      sx={(theme) => ({
        height: 28,
        minWidth: 38,
        fontSize: 11.5,
        fontWeight: 700,
        borderRadius: 2,
        borderColor: theme.palette.surface.borderSubtle,
        bgcolor: theme.palette.surface.card,
      })}
    />
  )
}

export default memo(UserCountBadge)
