import { memo } from 'react'
import { Box, Card, CardContent, Chip, Stack, Typography } from '@mui/material'
import type { IUserTarget } from '../pages/dashboard/interface/userData.interface'

export interface UserTargetCardProps {
  target: IUserTarget | null
}

const GOAL_LABELS: Record<IUserTarget['goalType'], string> = {
  fat_loss: 'Fat Loss',
  muscle_gain: 'Muscle Gain',
  maintenance: 'Maintenance',
}

export function UserTargetCard({ target }: UserTargetCardProps) {
  if (!target) {
    return (
      <Card
        variant="outlined"
        sx={(theme) => ({
          height: '100%',
          borderRadius: 3,
          bgcolor: theme.palette.surface.glassStrong,
          backdropFilter: 'blur(20px)',
          borderColor: theme.palette.surface.borderSubtle,
          boxShadow: theme.palette.surface.shadow,
        })}
      >
        <CardContent sx={{ p: 2.5 }}>
          <Typography variant="body2" color="text.secondary">
            No target configured.
          </Typography>
        </CardContent>
      </Card>
    )
  }

  const metrics = [
    { label: 'Calories', value: `${target.dailyCalories} kcal` },
    { label: 'Protein', value: `${target.protein} g` },
    { label: 'Carbs', value: `${target.carbs} g` },
    { label: 'Fat', value: `${target.fat} g` },
    { label: 'Fiber', value: `${target.fiber} g` },
    { label: 'Water', value: `${target.waterLiters} L` },
    { label: 'Goal Weight', value: `${target.targetWeightKg} kg` },
  ]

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
        <Stack spacing={1.75}>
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
              Daily Target
            </Typography>
            <Chip
              label={GOAL_LABELS[target.goalType]}
              size="small"
              variant="outlined"
              sx={{ height: 22, fontSize: 11, fontWeight: 700 }}
            />
          </Stack>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(92px, 1fr))',
              gap: 1,
            }}
          >
            {metrics.map((item) => (
              <Box
                key={item.label}
                sx={(theme) => ({
                  px: 1.25,
                  py: 1,
                  borderRadius: 2,
                  bgcolor: theme.palette.surface.card,
                  border: '1px solid',
                  borderColor: theme.palette.surface.borderSubtle,
                })}
              >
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
                  sx={(theme) => ({
                    fontWeight: 700,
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

export default memo(UserTargetCard)
