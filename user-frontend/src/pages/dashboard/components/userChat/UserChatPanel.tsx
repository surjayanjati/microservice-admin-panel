import { memo } from 'react'
import {
  Avatar,
  Box,
  Card,
  Chip,
  Divider,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import SendIcon from '@mui/icons-material/Send'
import { useAppSelector } from '@flexmantra/store'
import { selectUserInfo } from '../../../../store/slices/userData.slice'
import { getInitials } from '../../../../utils/user.utils'

interface StaticChatMessage {
  id: string
  sender: 'user' | 'coach'
  text: string
  time: string
}

const STATIC_MESSAGES: StaticChatMessage[] = [
  {
    id: '1',
    sender: 'user',
    text: 'Logged my breakfast oats & whey bowl. Should I bump protein today?',
    time: '09:14 AM',
  },
  {
    id: '2',
    sender: 'coach',
    text: 'Looks solid! Keep lunch around 50g protein and add 500ml water before training.',
    time: '09:18 AM',
  },
  {
    id: '3',
    sender: 'user',
    text: 'Got it, hitting legs at 6 PM and logging dinner right after.',
    time: '09:22 AM',
  },
  {
    id: '4',
    sender: 'coach',
    text: 'Great — aim for 185g total protein by tonight.',
    time: '09:25 AM',
  },
]

export function UserChatPanel() {
  const userInfo = useAppSelector(selectUserInfo)
  const displayName = userInfo?.name || 'Coach Chat'
  return (
    <Box
      component="aside"
      sx={{
        width: { xs: '100%', lg: 350 },
        flexShrink: 0,
        minHeight: { xs: 420, lg: 0 },
        p: { xs: 2, lg: 2.5 },
        pl: { lg: 0 },
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Card
        variant="outlined"
        sx={(theme) => ({
          flex: 1,
          minHeight: 0,
          display: 'flex',
          flexDirection: 'column',
          borderRadius: 3.5,
          bgcolor: theme.palette.surface.glassStrong,
          backdropFilter: 'blur(24px)',
          borderColor: theme.palette.surface.borderSubtle,
          boxShadow: theme.palette.surface.shadow,
        })}
      >
        {/* Chat Header */}
        <Stack
          direction="row"
          sx={{
            px: 2.25,
            py: 1.75,
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
            <Avatar
              sx={(theme) => ({
                width: 32,
                height: 32,
                fontSize: 12,
                fontWeight: 700,
                bgcolor: theme.palette.primary.main,
                color: theme.palette.primary.contrastText,
              })}
            >
              {getInitials(displayName)}
            </Avatar>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
                {displayName}
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ fontSize: 11 }}>
                Recent messages
              </Typography>
            </Box>
          </Stack>

          <Chip
            label="Online"
            size="small"
            variant="outlined"
            sx={(theme) => ({
              height: 22,
              fontSize: 11,
              fontWeight: 600,
              borderColor: theme.palette.surface.borderSubtle,
              bgcolor: theme.palette.surface.card,
            })}
          />
        </Stack>

        <Divider
          sx={(theme) => ({
            borderColor: theme.palette.surface.borderSubtle,
          })}
        />

        {/* Messages Thread */}
        <Stack
          spacing={1.5}
          sx={{
            flex: 1,
            minHeight: 0,
            overflowY: 'auto',
            p: 2,
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': { display: 'none' },
          }}
        >
          {STATIC_MESSAGES.map((msg) => {
            const isCoach = msg.sender === 'coach'
            return (
              <Box
                key={msg.id}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: isCoach ? 'flex-end' : 'flex-start',
                }}
              >
                <Box
                  sx={(theme) => ({
                    maxWidth: '85%',
                    px: 1.5,
                    py: 1.1,
                    borderRadius: 2.5,
                    borderTopRightRadius: isCoach ? 4 : 18,
                    borderTopLeftRadius: isCoach ? 18 : 4,
                    bgcolor: isCoach
                      ? theme.palette.primary.main
                      : theme.palette.surface.card,
                    color: isCoach
                      ? theme.palette.primary.contrastText
                      : 'text.primary',
                    border: isCoach ? 'none' : '1px solid',
                    borderColor: theme.palette.surface.borderSubtle,
                  })}
                >
                  <Typography variant="body2" sx={{ fontSize: 13, lineHeight: 1.45 }}>
                    {msg.text}
                  </Typography>
                </Box>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ mt: 0.4, px: 0.5, fontSize: 10.5 }}
                >
                  {msg.time}
                </Typography>
              </Box>
            )
          })}
        </Stack>

        <Divider
          sx={(theme) => ({
            borderColor: theme.palette.surface.borderSubtle,
          })}
        />

        {/* Static Input */}
        <Box sx={{ p: 1.5 }}>
          <TextField
            fullWidth
            size="small"
            placeholder="Write a message..."
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton size="small" edge="end" aria-label="Send message">
                      <SendIcon sx={{ fontSize: 17 }} />
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
            sx={(theme) => ({
              '& .MuiOutlinedInput-root': {
                borderRadius: 2.5,
                bgcolor: theme.palette.surface.input,
                fontSize: 13,
              },
            })}
          />
        </Box>
      </Card>
    </Box>
  )
}

export default memo(UserChatPanel)
