import { memo, useState } from 'react'
import {
  CircularProgress,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import TuneIcon from '@mui/icons-material/Tune'
import { useAppDispatch, useAppSelector } from '@flexmantra/store'
import { fetchUsersThunk, selectUsersLoading } from '../store/slices/users.slice'
import UserCountBadge from './UserCountBadge'
import { useDebounceCallback } from '../hooks/useDbounce.hook'

export function UserSearchBar() {
  const dispatch = useAppDispatch()
  const loading = useAppSelector(selectUsersLoading)
  const [query, setQuery] = useState('')

  // using debounce hook --------------/
  const debounceSearch = useDebounceCallback((value: string) => {
    void dispatch(fetchUsersThunk(value))
  }, 2000)





  return (
    <Stack
      direction="row"
      spacing={1}
      sx={{ px: 2, py: 1.75, alignItems: 'center' }}
    >
      <TextField
        fullWidth
        size="small"
        placeholder="Search name or email..."
        value={query}
        onChange={(e) => {
          const value = e.target.value
          setQuery(value)
          debounceSearch(value)
        }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
              </InputAdornment>
            ),
            endAdornment: loading ? (
              <InputAdornment position="end">
                <CircularProgress size={16} />
              </InputAdornment>
            ) : null,
          },
        }}
        sx={(theme) => ({
          flex: 1,
          minWidth: 0,
          '& .MuiOutlinedInput-root': {
            borderRadius: 2,
            bgcolor: theme.palette.surface.input,
            fontSize: 13.5,
          },
        })}
      />

      <UserCountBadge />

      <IconButton
        size="small"
        aria-label="Filter users"
        onClick={() => { }}
        sx={(theme) => ({
          width: 34,
          height: 34,
          borderRadius: 2,
          border: '1px solid',
          borderColor: theme.palette.surface.borderSubtle,
          bgcolor: theme.palette.surface.card,
          color: 'text.secondary',
          transition: 'background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease',
          '&:hover': {
            bgcolor: theme.palette.surface.cardHover,
            borderColor: theme.palette.surface.borderStrong,
            color: 'text.primary',
          },
        })}
      >
        <TuneIcon sx={{ fontSize: 18 }} />
      </IconButton>
    </Stack>
  )
}

export default memo(UserSearchBar)
