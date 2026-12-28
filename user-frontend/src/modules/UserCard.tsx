import { memo } from 'react'
import { Avatar, Box, Card, CardContent, Stack, Typography } from '@mui/material'
import { useAppDispatch, useAppSelector } from '@flexmantra/store'
import type { IDashboardUser } from '../pages/dashboard/interface/interface'
import { clearUserData, fetchUserDataThunk, selectSelectedPublicId, setSelectedPublicId } from '../store/slices/userData.slice'
import { userService } from '../pages/dashboard/user.factory'
import { getInitials } from '../utils/user.utils'
import { useToast } from '@flexmantra/ui-theme'

export interface UserCardProps {
  user: IDashboardUser
}

//// Main functional component for the user card -----------------------------/
export function UserCard({ user }: UserCardProps) {
  const selectedPublicId = useAppSelector(selectSelectedPublicId);

  //// importing dispatch ----------------/
  const dispatch = useAppDispatch();

  /// toast for the message --------------/
  const { showToast } = useToast()
  const isSelected = selectedPublicId === user.publicId

  /// function for selecting the user ----/
  const handleSelect = () => {
    try {
      dispatch(clearUserData());
      dispatch(setSelectedPublicId(user.publicId));
      void dispatch(
        fetchUserDataThunk({
          publicId: user.publicId,
          fetchUserById: userService.fetchUserById,
        }),
      );
    } catch (error) {
      showToast('Failed to select user', 'error')
    }
  }

  return (
    <Card
      variant="outlined"
      onClick={handleSelect}
      sx={(theme) => ({
        borderRadius: 2.5,
        cursor: 'pointer',
        borderColor: isSelected
          ? theme.palette.primary.main
          : theme.palette.surface.borderSubtle,
        bgcolor: isSelected
          ? theme.palette.surface.cardHover
          : theme.palette.surface.card,
        boxShadow: isSelected
          ? `0 0 0 2px ${theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.12)'}, ${theme.palette.surface.cardHoverShadow}`
          : theme.palette.surface.cardShadow,
        transform: isSelected ? 'translateY(-1px)' : 'none',
        transition:
          'background-color 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease, transform 0.15s ease',
        '&:hover': {
          bgcolor: theme.palette.surface.cardHover,
          borderColor: isSelected
            ? theme.palette.primary.main
            : theme.palette.surface.borderStrong,
          boxShadow: isSelected
            ? `0 0 0 2px ${theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.12)'}, ${theme.palette.surface.cardHoverShadow}`
            : theme.palette.surface.cardHoverShadow,
          transform: 'translateY(-1px)',
        },
      })}
    >
      <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
          <Avatar
            sx={(theme) => ({
              width: 38,
              height: 38,
              fontSize: 12.5,
              fontWeight: 700,
              bgcolor: isSelected
                ? theme.palette.primary.main
                : theme.palette.surface.avatarBg,
              color: isSelected
                ? theme.palette.primary.contrastText
                : theme.palette.surface.avatarText,
              border: '1px solid',
              borderColor: isSelected
                ? theme.palette.primary.main
                : theme.palette.surface.borderSubtle,
              transition: 'background-color 0.15s ease, color 0.15s ease',
            })}
          >
            {getInitials(user.name)}
          </Avatar>

          <Box sx={{ minWidth: 0, flex: 1 }}>
            <Typography
              variant="body2"
              noWrap
              sx={{ fontWeight: isSelected ? 700 : 600 }}
            >
              {user.name}
            </Typography>
            <Typography
              variant="caption"
              color="text.secondary"
              noWrap
              sx={{ display: 'block', fontSize: 12 }}
            >
              {user.email}
            </Typography>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  )
}

export default memo(UserCard)
