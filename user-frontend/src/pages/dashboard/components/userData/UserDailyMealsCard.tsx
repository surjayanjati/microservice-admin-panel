import { memo, useEffect, useMemo, useState, type ReactElement } from 'react'
import {
  Avatar,
  Box,
  Card,
  CardContent,
  Chip,
  Collapse,
  Divider,
  IconButton,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material'
import AccessTimeIcon from '@mui/icons-material/AccessTime'
import BakeryDiningIcon from '@mui/icons-material/BakeryDining'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import DinnerDiningIcon from '@mui/icons-material/DinnerDining'
import ExpandLessIcon from '@mui/icons-material/ExpandLess'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import FreeBreakfastIcon from '@mui/icons-material/FreeBreakfast'
import Inventory2Icon from '@mui/icons-material/Inventory2'
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment'
import LunchDiningIcon from '@mui/icons-material/LunchDining'
import RestaurantOutlinedIcon from '@mui/icons-material/RestaurantOutlined'
import ScaleIcon from '@mui/icons-material/Scale'
import ScienceIcon from '@mui/icons-material/Science'
import EmptyState from '../../../../modules/EmptyState'
import ImagePreviewModal from '../../../../modules/ImagePreviewModal'
import type { IMealMicros, IUserMeal } from '../../interface/userData.interface'
import { mealDailyHelper } from '../../utils/mealDaily.utils'

export interface UserDailyMealsCardProps {
  meals: IUserMeal[]
}

const MEAL_TYPE_ICONS: Record<IUserMeal['mealType'], ReactElement> = {
  breakfast: <FreeBreakfastIcon sx={{ fontSize: '12px !important' }} />,
  lunch: <LunchDiningIcon sx={{ fontSize: '12px !important' }} />,
  dinner: <DinnerDiningIcon sx={{ fontSize: '12px !important' }} />,
  snack: <BakeryDiningIcon sx={{ fontSize: '12px !important' }} />,
}

const MICRO_LABELS: Array<{ key: keyof IMealMicros; label: string; unit: string }> = [
  { key: 'fiber', label: 'Fiber', unit: 'g' },
  { key: 'sugar', label: 'Sugar', unit: 'g' },
  { key: 'sodium', label: 'Sodium', unit: 'mg' },
  { key: 'potassium', label: 'Potassium', unit: 'mg' },
  { key: 'calcium', label: 'Calcium', unit: 'mg' },
  { key: 'iron', label: 'Iron', unit: 'mg' },
  { key: 'magnesium', label: 'Magnesium', unit: 'mg' },
  { key: 'zinc', label: 'Zinc', unit: 'mg' },
  { key: 'vitaminA', label: 'Vit A', unit: 'mcg' },
  { key: 'vitaminC', label: 'Vit C', unit: 'mg' },
  { key: 'vitaminD', label: 'Vit D', unit: 'mcg' },
  { key: 'vitaminB12', label: 'Vit B12', unit: 'mcg' },
]

export function UserDailyMealsCard({ meals }: UserDailyMealsCardProps) {
  const [selectedDate, setSelectedDate] = useState<string>(() =>
    mealDailyHelper.getDefaultDate(meals),
  )
  const [expandedMealId, setExpandedMealId] = useState<string | null>(null)
  const [previewImage, setPreviewImage] = useState<{ src: string; title: string } | null>(null)

  useEffect(() => {
    setSelectedDate(mealDailyHelper.getDefaultDate(meals))
    setExpandedMealId(null)
  }, [meals])

  const dayMeals = useMemo(
    () => mealDailyHelper.getMealsForDate(meals, selectedDate),
    [meals, selectedDate],
  )
  const summary = useMemo(
    () => mealDailyHelper.getDailySummary(dayMeals, selectedDate),
    [dayMeals, selectedDate],
  )

  return (
    <Card
      variant="outlined"
      sx={(theme) => ({
        width: '100%',
        height: { lg: 410 },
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
          p: { xs: 2, md: 2.25 },
          '&:last-child': { pb: 2.25 },
          flex: 1,
          minHeight: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: 1.5,
        }}
      >
        {/* Top Header + Calendar Date Controls */}
        <Stack
          direction="row"
          spacing={1}
          sx={{
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
          }}
        >
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <RestaurantOutlinedIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography
              variant="caption"
              sx={(theme) => ({
                color: theme.palette.surface.heading,
                fontWeight: 800,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              })}
            >
              Daily Meals
            </Typography>
            <Chip
              label={summary.mealCount}
              size="small"
              variant="outlined"
              sx={{ height: 20, fontSize: 11, fontWeight: 700 }}
            />
          </Stack>

          <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
            <Tooltip title="Previous day">
              <IconButton
                size="small"
                onClick={() => setSelectedDate((d) => mealDailyHelper.shiftDate(d, -1))}
                sx={(theme) => ({
                  border: '1px solid',
                  borderColor: theme.palette.surface.borderSubtle,
                  borderRadius: 1.5,
                })}
              >
                <ChevronLeftIcon fontSize="small" />
              </IconButton>
            </Tooltip>

            <TextField
              type="date"
              size="small"
              value={selectedDate}
              onChange={(e) => e.target.value && setSelectedDate(e.target.value)}
              slotProps={{ htmlInput: { 'aria-label': 'Meal date' } }}
              sx={(theme) => ({
                width: 134,
                '& .MuiOutlinedInput-root': {
                  height: 30,
                  fontSize: 12,
                  borderRadius: 1.5,
                  bgcolor: theme.palette.surface.input,
                },
              })}
            />

            <Tooltip title="Next day">
              <IconButton
                size="small"
                onClick={() => setSelectedDate((d) => mealDailyHelper.shiftDate(d, 1))}
                sx={(theme) => ({
                  border: '1px solid',
                  borderColor: theme.palette.surface.borderSubtle,
                  borderRadius: 1.5,
                })}
              >
                <ChevronRightIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Stack>
        </Stack>

        {/* Segregated Day Summary Bar */}
        <Box
          sx={(theme) => ({
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            borderRadius: 2,
            bgcolor: theme.palette.surface.card,
            border: '1px solid',
            borderColor: theme.palette.surface.borderSubtle,
            overflow: 'hidden',
          })}
        >
          {[
            { label: 'Calories', value: `${summary.totalCalories}`, unit: 'kcal' },
            { label: 'Protein', value: `${summary.totalProtein}`, unit: 'g' },
            { label: 'Carbs', value: `${summary.totalCarbs}`, unit: 'g' },
            { label: 'Fat', value: `${summary.totalFat}`, unit: 'g' },
          ].map((item, idx) => (
            <Box
              key={item.label}
              sx={(theme) => ({
                px: 1.25,
                py: 0.9,
                borderRight: idx < 3 ? '1px solid' : 'none',
                borderColor: theme.palette.surface.borderSubtle,
              })}
            >
              <Typography
                variant="caption"
                sx={(theme) => ({
                  fontSize: 10.5,
                  display: 'block',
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
                  fontWeight: 700,
                  fontSize: 13,
                  color: theme.palette.surface.value,
                })}
              >
                {item.value}{' '}
                <Typography
                  component="span"
                  variant="caption"
                  sx={(theme) => ({
                    fontSize: 10.5,
                    color: theme.palette.surface.muted,
                  })}
                >
                  {item.unit}
                </Typography>
              </Typography>
            </Box>
          ))}
        </Box>

        {/* Meals List (Scrollable without visible scrollbar) */}
        {dayMeals.length === 0 ? (
          <EmptyState message="No meals logged for this day" />
        ) : (
          <Stack
            spacing={1}
            sx={{
              flex: 1,
              minHeight: 0,
              overflowY: 'auto',
              scrollbarWidth: 'none',
              '&::-webkit-scrollbar': { display: 'none' },
            }}
          >
            {dayMeals.map((meal) => {
              const isExpanded = expandedMealId === meal.id
              return (
                <Card
                  key={meal.id}
                  variant="outlined"
                  sx={(theme) => ({
                    flexShrink: 0,
                    borderRadius: 2.25,
                    bgcolor: theme.palette.surface.card,
                    borderColor: isExpanded
                      ? theme.palette.surface.borderStrong
                      : theme.palette.surface.borderSubtle,
                    transition: 'border-color 0.15s ease, background-color 0.15s ease',
                    '&:hover': {
                      borderColor: theme.palette.surface.borderStrong,
                    },
                  })}
                >
                  <Box
                    onClick={() =>
                      setExpandedMealId((prev) => (prev === meal.id ? null : meal.id))
                    }
                    sx={{
                      px: 1.5,
                      py: 1.15,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.25,
                    }}
                  >
                    <Avatar
                      variant="rounded"
                      src={meal.imageUrl}
                      alt={meal.mealName}
                      onClick={(e) => {
                        if (!meal.imageUrl) return
                        e.stopPropagation()
                        setPreviewImage({ src: meal.imageUrl, title: meal.mealName })
                      }}
                      sx={(theme) => ({
                        width: 46,
                        height: 46,
                        borderRadius: 2,
                        flexShrink: 0,
                        cursor: meal.imageUrl ? 'zoom-in' : 'inherit',
                        bgcolor: theme.palette.surface.avatarBg,
                        color: theme.palette.surface.avatarText,
                        border: '1px solid',
                        borderColor: theme.palette.surface.borderSubtle,
                        transition: 'transform 0.15s ease',
                        ...(meal.imageUrl ? { '&:hover': { transform: 'scale(1.05)' } } : {}),
                      })}
                    >
                      <RestaurantOutlinedIcon sx={{ fontSize: 18 }} />
                    </Avatar>

                    <Box sx={{ minWidth: 0, flex: 1 }}>
                      <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center', mb: 0.4 }}>
                        <Typography
                          variant="body2"
                          noWrap
                          sx={(theme) => ({
                            fontWeight: 700,
                            fontSize: 13,
                            color: theme.palette.surface.heading,
                          })}
                        >
                          {meal.mealName}
                        </Typography>
                        <Chip
                          icon={MEAL_TYPE_ICONS[meal.mealType]}
                          label={meal.mealType}
                          size="small"
                          variant="outlined"
                          sx={{
                            height: 20,
                            fontSize: 10,
                            fontWeight: 600,
                            textTransform: 'capitalize',
                            '& .MuiChip-icon': { ml: 0.6 },
                          }}
                        />
                      </Stack>

                      <Stack
                        direction="row"
                        spacing={1.25}
                        sx={{ alignItems: 'center', flexWrap: 'wrap', rowGap: 0.25 }}
                      >
                        <Stack direction="row" spacing={0.4} sx={{ alignItems: 'center' }}>
                          <Inventory2Icon sx={{ fontSize: 12, color: 'text.secondary' }} />
                          <Typography variant="caption" color="text.secondary" sx={{ fontSize: 11 }}>
                            {mealDailyHelper.getMealQuantityLabel(meal)}
                          </Typography>
                        </Stack>

                        <Stack direction="row" spacing={0.4} sx={{ alignItems: 'center' }}>
                          <LocalFireDepartmentIcon sx={{ fontSize: 12, color: 'text.secondary' }} />
                          <Typography variant="caption" color="text.secondary" sx={{ fontSize: 11 }}>
                            {meal.totalCalories} kcal
                          </Typography>
                        </Stack>

                        <Stack direction="row" spacing={0.4} sx={{ alignItems: 'center' }}>
                          <AccessTimeIcon sx={{ fontSize: 12, color: 'text.secondary' }} />
                          <Typography variant="caption" color="text.secondary" sx={{ fontSize: 11 }}>
                            {mealDailyHelper.formatMealTime(meal.loggedAt)}
                          </Typography>
                        </Stack>

                        <Typography variant="caption" sx={{ fontWeight: 600, fontSize: 11 }}>
                          P {meal.totalProtein}g · C {meal.totalCarbs}g · F {meal.totalFat}g
                        </Typography>
                      </Stack>
                    </Box>

                    <IconButton
                      size="small"
                      aria-label={isExpanded ? 'Collapse meal' : 'Expand meal'}
                    >
                      {isExpanded ? (
                        <ExpandLessIcon fontSize="small" />
                      ) : (
                        <ExpandMoreIcon fontSize="small" />
                      )}
                    </IconButton>
                  </Box>

                  <Collapse in={isExpanded} unmountOnExit>
                    <Divider
                      sx={(theme) => ({ borderColor: theme.palette.surface.borderSubtle })}
                    />
                    <Stack spacing={1.25} sx={{ p: 1.5 }}>
                      <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center' }}>
                        <RestaurantOutlinedIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ fontWeight: 700, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em' }}
                        >
                          Ingredients ({meal.ingredients.length})
                        </Typography>
                      </Stack>

                      {meal.ingredients.map((ing, idx) => (
                        <Box
                          key={`${meal.id}-ing-${idx}`}
                          sx={(theme) => ({
                            p: 1.25,
                            borderRadius: 2,
                            bgcolor: theme.palette.surface.input,
                            border: '1px solid',
                            borderColor: theme.palette.surface.borderSubtle,
                          })}
                        >
                          {/* Ingredient Header Row */}
                          <Stack
                            direction="row"
                            spacing={1}
                            sx={{
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              flexWrap: 'wrap',
                              mb: 1,
                            }}
                          >
                            <Typography variant="caption" sx={{ fontWeight: 700, fontSize: 12.5 }}>
                              {ing.name}
                            </Typography>

                            <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center' }}>
                              <Chip
                                icon={<ScaleIcon sx={{ fontSize: '12px !important' }} />}
                                label={`${ing.quantity} ${ing.unit}`}
                                size="small"
                                variant="outlined"
                                sx={{ height: 20, fontSize: 10.5, fontWeight: 600 }}
                              />
                              <Chip
                                icon={<LocalFireDepartmentIcon sx={{ fontSize: '12px !important' }} />}
                                label={`${ing.calories} kcal`}
                                size="small"
                                variant="outlined"
                                sx={{ height: 20, fontSize: 10.5, fontWeight: 600 }}
                              />
                            </Stack>
                          </Stack>

                          {/* Segregated Ingredient Macros */}
                          <Box
                            sx={(theme) => ({
                              display: 'grid',
                              gridTemplateColumns: 'repeat(3, 1fr)',
                              borderRadius: 1.5,
                              bgcolor: theme.palette.surface.card,
                              border: '1px solid',
                              borderColor: theme.palette.surface.borderSubtle,
                              mb: 1,
                            })}
                          >
                            {[
                              { label: 'Protein', value: `${ing.protein} g` },
                              { label: 'Carbs', value: `${ing.carbs} g` },
                              { label: 'Fat', value: `${ing.fat} g` },
                            ].map((macro, mIdx) => (
                              <Box
                                key={macro.label}
                                sx={(theme) => ({
                                  px: 1,
                                  py: 0.6,
                                  borderRight: mIdx < 2 ? '1px solid' : 'none',
                                  borderColor: theme.palette.surface.borderSubtle,
                                })}
                              >
                                <Typography
                                  variant="caption"
                                  color="text.secondary"
                                  sx={{ fontSize: 10, display: 'block' }}
                                >
                                  {macro.label}
                                </Typography>
                                <Typography variant="caption" sx={{ fontWeight: 700, fontSize: 11.5 }}>
                                  {macro.value}
                                </Typography>
                              </Box>
                            ))}
                          </Box>

                          {/* Micronutrients Section */}
                          <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center', mb: 0.6 }}>
                            <ScienceIcon sx={{ fontSize: 12, color: 'text.secondary' }} />
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{ fontWeight: 700, fontSize: 10.5, textTransform: 'uppercase', letterSpacing: '0.05em' }}
                            >
                              Micronutrients
                            </Typography>
                          </Stack>

                          <Box
                            sx={{
                              display: 'grid',
                              gridTemplateColumns: 'repeat(3, 1fr)',
                              columnGap: 1,
                              rowGap: 0.4,
                            }}
                          >
                            {MICRO_LABELS.map((m) => (
                              <Typography
                                key={m.key}
                                variant="caption"
                                color="text.secondary"
                                noWrap
                                sx={{ fontSize: 10.5 }}
                              >
                                {m.label}: <strong>{ing.micros?.[m.key] ?? 0}</strong> {m.unit}
                              </Typography>
                            ))}
                          </Box>
                        </Box>
                      ))}
                    </Stack>
                  </Collapse>
                </Card>
              )
            })}
          </Stack>
        )}

        <ImagePreviewModal
          open={Boolean(previewImage)}
          src={previewImage?.src}
          title={previewImage?.title}
          onClose={() => setPreviewImage(null)}
        />
      </CardContent>
    </Card>
  )
}

export default memo(UserDailyMealsCard)
