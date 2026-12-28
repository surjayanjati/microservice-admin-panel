import { memo, useState } from 'react'
import {
  Box,
  Card,
  CardContent,
  IconButton,
  Stack,
  SvgIcon,
  Tooltip,
  Typography,
} from '@mui/material'
import ChatOutlinedIcon from '@mui/icons-material/ChatOutlined'
import CloseIcon from '@mui/icons-material/Close'
import MailOutlineOutlinedIcon from '@mui/icons-material/MailOutlineOutlined'
import { useAppSelector } from '@flexmantra/store'
import EmptyState from '../../../../modules/EmptyState'
import Loader from '../../../../modules/Loader'
import UserInfoCard from '../../../../modules/UserInfoCard'
import UserTargetCard from '../../../../modules/UserTargetCard'
import UserEmailDialog from '../userEmail/UserEmailDialog'
import UserDailyMealsCard from './UserDailyMealsCard'
import UserNutritionChart from './UserNutritionChart'
import {
  selectSelectedPublicId,
  selectUserDataError,
  selectUserDataLoading,
  selectUserInfo,
  selectUserMeals,
  selectUserTarget,
} from '../../../../store/slices/userData.slice'

const USER_ICON_PATH =
  'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'

export interface UserDataSectionProps {
  chatOpen: boolean
  onToggleChat: () => void
}

export function UserDataSection({ chatOpen, onToggleChat }: UserDataSectionProps) {
  const [emailOpen, setEmailOpen] = useState(false)
  const selectedPublicId = useAppSelector(selectSelectedPublicId)
  const userInfo = useAppSelector(selectUserInfo)
  const target = useAppSelector(selectUserTarget)
  const meals = useAppSelector(selectUserMeals)
  const loading = useAppSelector(selectUserDataLoading)
  const error = useAppSelector(selectUserDataError)

  const hasUserData = Boolean(!loading && userInfo)

  return (
    <Box
      component="main"
      sx={{
        flex: 1,
        minWidth: 0,
        minHeight: 0,
        position: 'relative',
        overflowY: 'auto',
        scrollbarWidth: 'none',
        '&::-webkit-scrollbar': { display: 'none' },
        display: 'flex',
        flexDirection: 'column',
        alignItems: hasUserData ? 'stretch' : 'center',
        justifyContent: hasUserData ? 'flex-start' : 'center',
        p: hasUserData ? { xs: 1.5, md: 2 } : { xs: 2.5, md: 3.5 },
        transition: 'all 0.2s ease',
      }}
    >
      {loading ? (
        <Loader size={32} />
      ) : userInfo ? (
        <Stack spacing={1.25} sx={{ position: 'relative', zIndex: 1, width: '100%' }}>
          <Stack
            direction="row"
            spacing={1}
            sx={{ justifyContent: 'flex-end', alignItems: 'center' }}
          >
            <Tooltip title="Send email">
              <IconButton
                onClick={() => setEmailOpen(true)}
                aria-label="Send email"
                sx={(theme) => ({
                  width: 34,
                  height: 34,
                  borderRadius: 2.5,
                  border: '1px solid',
                  borderColor: theme.palette.surface.borderSubtle,
                  bgcolor: theme.palette.surface.glassStrong,
                  color: 'text.primary',
                  boxShadow: theme.palette.surface.cardShadow,
                  backdropFilter: 'blur(16px)',
                  transition: 'all 0.15s ease',
                  '&:hover': {
                    bgcolor: theme.palette.surface.cardHover,
                    borderColor: theme.palette.surface.borderStrong,
                  },
                })}
              >
                <MailOutlineOutlinedIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </Tooltip>

            <Tooltip title={chatOpen ? 'Close chat' : 'Open chat'}>
              <IconButton
                onClick={onToggleChat}
                aria-label={chatOpen ? 'Close chat' : 'Open chat'}
                sx={(theme) => ({
                  width: 34,
                  height: 34,
                  borderRadius: 2.5,
                  border: '1px solid',
                  borderColor: chatOpen
                    ? theme.palette.primary.main
                    : theme.palette.surface.borderSubtle,
                  bgcolor: chatOpen
                    ? theme.palette.primary.main
                    : theme.palette.surface.glassStrong,
                  color: chatOpen
                    ? theme.palette.primary.contrastText
                    : 'text.primary',
                  boxShadow: theme.palette.surface.cardShadow,
                  backdropFilter: 'blur(16px)',
                  transition: 'all 0.15s ease',
                  '&:hover': {
                    bgcolor: chatOpen
                      ? theme.palette.primary.main
                      : theme.palette.surface.cardHover,
                    borderColor: chatOpen
                      ? theme.palette.primary.main
                      : theme.palette.surface.borderStrong,
                  },
                })}
              >
                {chatOpen ? (
                  <CloseIcon sx={{ fontSize: 18 }} />
                ) : (
                  <ChatOutlinedIcon sx={{ fontSize: 18 }} />
                )}
              </IconButton>
            </Tooltip>
          </Stack>

          <Box
            sx={{
              width: '100%',
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                lg: chatOpen ? '1fr' : '1fr 1fr',
                xl: '1fr 1fr',
              },
              gap: 2.5,
              alignItems: 'stretch',
            }}
          >
            <UserInfoCard userInfo={userInfo} />
            <UserTargetCard target={target} />
          </Box>

          <Box
            sx={{
              width: '100%',
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                lg: chatOpen ? '1fr' : '1fr 1fr',
                xl: '1fr 1fr',
              },
              gap: 2.5,
              alignItems: 'stretch',
            }}
          >
            <UserNutritionChart meals={meals} target={target} />
            <UserDailyMealsCard meals={meals} />
          </Box>

          <UserEmailDialog
            open={emailOpen}
            onClose={() => setEmailOpen(false)}
            userInfo={userInfo}
          />
        </Stack>
      ) : selectedPublicId && error ? (
        <Card
          variant="outlined"
          sx={(theme) => ({
            position: 'relative',
            zIndex: 1,
            width: '100%',
            maxWidth: 460,
            borderRadius: 3.5,
            bgcolor: theme.palette.surface.glassStrong,
            backdropFilter: 'blur(24px)',
            borderColor: theme.palette.surface.borderSubtle,
            boxShadow: theme.palette.surface.shadow,
          })}
        >
          <CardContent sx={{ p: 3 }}>
            <EmptyState message={error} />
          </CardContent>
        </Card>
      ) : (
        <Card
          variant="outlined"
          sx={(theme) => ({
            position: 'relative',
            zIndex: 1,
            width: '100%',
            maxWidth: 460,
            borderRadius: 3.5,
            bgcolor: theme.palette.surface.glassStrong,
            backdropFilter: 'blur(24px)',
            borderColor: theme.palette.surface.borderSubtle,
            boxShadow: theme.palette.surface.shadow,
          })}
        >
          <CardContent sx={{ p: { xs: 3.5, sm: 4.5 }, textAlign: 'center' }}>
            <Stack spacing={1.5} sx={{ alignItems: 'center' }}>
              <Box
                sx={(theme) => ({
                  width: 48,
                  height: 48,
                  borderRadius: 3,
                  display: 'grid',
                  placeItems: 'center',
                  bgcolor: theme.palette.surface.avatarBg,
                  color: theme.palette.surface.avatarText,
                  border: '1px solid',
                  borderColor: theme.palette.surface.borderSubtle,
                })}
              >
                <SvgIcon fontSize="small">
                  <path d={USER_ICON_PATH} />
                </SvgIcon>
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: '-0.01em' }}>
                Select a user
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.65 }}>
                Choose a user from the left sidebar to view their details.
              </Typography>
            </Stack>
          </CardContent>
        </Card>
      )}
    </Box>
  )
}

export default memo(UserDataSection)
