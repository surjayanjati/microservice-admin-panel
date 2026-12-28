import { memo, useEffect } from 'react'
import { Box, Stack } from '@mui/material'
import { useAppDispatch, useAppSelector, type RootState } from '@flexmantra/store'
import { fetchUsersThunk } from '../store/slices/users.slice'
import EmptyState from './EmptyState'
import Loader from './Loader'
import UserCard from './UserCard'

function UserSidebar() {
  const dispatch = useAppDispatch()
  const { list, loading } =
    useAppSelector((state: RootState) => state.users) ?? {
      list: [],
      loading: false,
    }

  useEffect(() => {
    if (list.length === 0 && !loading) {
      void dispatch(fetchUsersThunk())
    }
  }, [])

  if (loading) {
    return <Loader size={24} />
  }

  if (list.length === 0) {
    return <EmptyState message="No Users" />
  }

  return (
    <Box
      sx={{
        p: 1.5,
        overflowY: 'auto',
        flex: 1,
        scrollbarWidth: 'none',
        '&::-webkit-scrollbar': { display: 'none' },
      }}
    >
      <Stack spacing={1}>
        {list.map((user) => (
          <UserCard key={user.publicId} user={user} />
        ))}
      </Stack>
    </Box>
  )
}

export default memo(UserSidebar)
