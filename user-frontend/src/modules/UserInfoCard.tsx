import { memo } from 'react'
import { Box, Card, CardContent, Chip, Stack, Typography } from '@mui/material'
import type { IUserInfo } from '../pages/dashboard/interface/userData.interface'

export interface UserInfoCardProps {
  userInfo: IUserInfo
}

export function UserInfoCard({ userInfo }: UserInfoCardProps) {
  const details = [
    userInfo.age !== undefined ? { label: 'Age', value: `${userInfo.age} yrs` } : null,
    userInfo.gender ? { label: 'Gender', value: userInfo.gender } : null,
    userInfo.heightCm !== undefined ? { label: 'Height', value: `${userInfo.heightCm} cm` } : null,
    userInfo.weightKg !== undefined ? { label: 'Weight', value: `${userInfo.weightKg} kg` } : null,
    userInfo.activityLevel ? { label: 'Activity', value: userInfo.activityLevel } : null,
    userInfo.dietaryPreference ? { label: 'Diet', value: userInfo.dietaryPreference } : null,
    userInfo.allergies?.length
      ? { label: 'Allergies', value: userInfo.allergies.join(', ') }
      : null,
    userInfo.subscription
      ? {
          label: 'Plan',
          value: `${userInfo.subscription.planName} (${userInfo.subscription.amount} ${userInfo.subscription.currency})`,
        }
      : null,
    userInfo.subscription?.endDate
      ? {
          label: 'Renewal / End',
          value: userInfo.subscription.endDate.slice(0, 10),
        }
      : null,
    userInfo.createdAt ? { label: 'Joined', value: userInfo.createdAt.slice(0, 10) } : null,
  ].filter((item): item is { label: string; value: string } => Boolean(item))

  return (
    <Card
      variant="outlined"
      sx={(theme) => ({
        height: 220,
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 3,
        bgcolor: theme.palette.surface.glassStrong,
        backdropFilter: 'blur(20px)',
        borderColor: theme.palette.surface.borderSubtle,
        boxShadow: theme.palette.surface.shadow,
      })}
    >
      <CardContent
        sx={{
          p: 2.25,
          '&:last-child': { pb: 2.25 },
          flex: 1,
          minHeight: 0,
          overflowY: 'auto',
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' },
        }}
      >
        <Stack spacing={1.5}>
          <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography
              variant="caption"
              sx={(theme) => ({
                color: theme.palette.surface.heading,
                fontWeight: 800,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              })}
            >
              User Details
            </Typography>
            {userInfo.subscription && (
              <Chip
                label={userInfo.subscription.status}
                size="small"
                variant="outlined"
                sx={{
                  height: 22,
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: 'capitalize',
                }}
              />
            )}
          </Stack>

          <Typography
            variant="body2"
            sx={(theme) => ({ color: theme.palette.surface.muted, lineHeight: 1.5 })}
          >
            {userInfo.userDescription || 'No description provided.'}
          </Typography>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
              columnGap: 2,
              rowGap: 1.25,
            }}
          >
            {details.map((item) => (
              <Box key={item.label}>
                <Typography
                  variant="caption"
                  sx={(theme) => ({
                    display: 'block',
                    fontSize: 11,
                    color: theme.palette.surface.label,
                    fontWeight: 500,
                  })}
                >
                  {item.label}
                </Typography>
                <Typography
                  variant="body2"
                  noWrap
                  sx={(theme) => ({
                    fontWeight: 600,
                    fontSize: 13,
                    color: theme.palette.surface.value,
                  })}
                >
                  {item.value}
                </Typography>
              </Box>
            ))}
          </Box>
        </Stack>
      </CardContent>
    </Card>
  )
}

export default memo(UserInfoCard)
