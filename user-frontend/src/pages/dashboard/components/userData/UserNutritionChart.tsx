import { memo, useEffect, useMemo, useState } from 'react'
import {
  Box,
  Button,
  Card,
  CardContent,
  IconButton,
  Stack,
  Tab,
  Tabs,
  TextField,
  Tooltip,
  Typography,
  useTheme,
} from '@mui/material'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import type { IUserMeal, IUserTarget } from '../../interface/userData.interface'
import {
  MealGraphHelper,
  mealGraphHelper,
  type DailyMacroPoint,
  type DateRange,
  type MacroTabKey,
} from '../../utils/mealGraph.utils'

export interface UserNutritionChartProps {
  meals: IUserMeal[]
  target: IUserTarget | null
}

export function UserNutritionChart({ meals, target }: UserNutritionChartProps) {
  const theme = useTheme()
  const [activeTab, setActiveTab] = useState<MacroTabKey>('all')
  const [range, setRange] = useState<DateRange>(() =>
    mealGraphHelper.getDefaultWeekRange(meals),
  )
  const [hoveredPoint, setHoveredPoint] = useState<DailyMacroPoint | null>(null)

  useEffect(() => {
    setRange(mealGraphHelper.getDefaultWeekRange(meals))
    setHoveredPoint(null)
  }, [meals])

  const points = useMemo(
    () => mealGraphHelper.aggregateByDay(meals, range),
    [meals, range],
  )
  const summary = useMemo(
    () => mealGraphHelper.getSummary(points, activeTab),
    [points, activeTab],
  )
  const targetVal = useMemo(
    () => mealGraphHelper.getTargetValue(target, activeTab),
    [target, activeTab],
  )

  const currentTabMeta =
    MealGraphHelper.TABS.find((t) => t.key === activeTab) ?? MealGraphHelper.TABS[0]

  const maxVal = useMemo(() => {
    const dataMax = points.reduce(
      (max, p) => Math.max(max, mealGraphHelper.getPointValue(p, activeTab)),
      0,
    )
    const combined = Math.max(dataMax, targetVal ?? 0, 10)
    return Math.ceil(combined * 1.15)
  }, [points, activeTab, targetVal])

  const shiftDays = Math.max(points.length, 7)

  const chartHeight = 195
  const chartWidth = 680
  const padLeft = 42
  const padRight = 14
  const padTop = 16
  const padBottom = 28
  const innerW = chartWidth - padLeft - padRight
  const innerH = chartHeight - padTop - padBottom

  const barStep = points.length > 0 ? innerW / points.length : innerW
  const barWidth = Math.min(Math.max(barStep * 0.52, 8), 28)

  const targetY =
    targetVal !== null
      ? padTop + innerH - (targetVal / maxVal) * innerH
      : null

  const chartColors = theme.palette.surface.chart

  return (
    <Card
      variant="outlined"
      sx={{
        width: '100%',
        height: { lg: 410 },
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 3,
        bgcolor: theme.palette.surface.glassStrong,
        backdropFilter: 'blur(20px)',
        borderColor: theme.palette.surface.borderSubtle,
        boxShadow: theme.palette.surface.shadow,
      }}
    >
      <CardContent
        sx={{
          p: { xs: 2, md: 2.25 },
          '&:last-child': { pb: 2.25 },
          flex: 1,
          minHeight: 0,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Stack spacing={1.5} sx={{ flex: 1, minHeight: 0 }}>
          {/* Top Row: Macro Tabs + Responsive Calendar Controls */}
          <Stack spacing={1.25}>
            <Tabs
              value={activeTab}
              onChange={(_e, val: MacroTabKey) => setActiveTab(val)}
              variant="scrollable"
              scrollButtons="auto"
              sx={{
                minHeight: 34,
                '& .MuiTab-root': {
                  minHeight: 34,
                  py: 0.5,
                  px: 1.5,
                  fontSize: 12.5,
                  fontWeight: 600,
                  textTransform: 'none',
                },
              }}
            >
              {MealGraphHelper.TABS.map((tab) => (
                <Tab key={tab.key} value={tab.key} label={tab.label} />
              ))}
            </Tabs>

            {/* Date Range Picker & Step Controls */}
            <Stack
              direction="row"
              spacing={0.75}
              sx={{
                alignItems: 'center',
                flexWrap: 'wrap',
                rowGap: 0.75,
              }}
            >
              <Tooltip title="Previous range">
                <IconButton
                  size="small"
                  onClick={() => setRange((r) => mealGraphHelper.shiftRange(r, -shiftDays))}
                  sx={{
                    border: '1px solid',
                    borderColor: theme.palette.surface.borderSubtle,
                    borderRadius: 1.5,
                  }}
                >
                  <ChevronLeftIcon fontSize="small" />
                </IconButton>
              </Tooltip>

              <TextField
                type="date"
                size="small"
                value={range.startDate}
                onChange={(e) =>
                  e.target.value &&
                  setRange((r) => ({ ...r, startDate: e.target.value }))
                }
                slotProps={{ htmlInput: { 'aria-label': 'Start date' } }}
                sx={{
                  flex: '1 1 120px',
                  minWidth: 118,
                  maxWidth: 148,
                  '& .MuiOutlinedInput-root': {
                    height: 30,
                    fontSize: 12,
                    borderRadius: 1.5,
                    bgcolor: theme.palette.surface.input,
                  },
                }}
              />

              <Typography variant="caption" color="text.secondary" sx={{ px: 0.25 }}>
                to
              </Typography>

              <TextField
                type="date"
                size="small"
                value={range.endDate}
                onChange={(e) =>
                  e.target.value &&
                  setRange((r) => ({ ...r, endDate: e.target.value }))
                }
                slotProps={{ htmlInput: { 'aria-label': 'End date' } }}
                sx={{
                  flex: '1 1 120px',
                  minWidth: 118,
                  maxWidth: 148,
                  '& .MuiOutlinedInput-root': {
                    height: 30,
                    fontSize: 12,
                    borderRadius: 1.5,
                    bgcolor: theme.palette.surface.input,
                  },
                }}
              />

              <Tooltip title="Next range">
                <IconButton
                  size="small"
                  onClick={() => setRange((r) => mealGraphHelper.shiftRange(r, shiftDays))}
                  sx={{
                    border: '1px solid',
                    borderColor: theme.palette.surface.borderSubtle,
                    borderRadius: 1.5,
                  }}
                >
                  <ChevronRightIcon fontSize="small" />
                </IconButton>
              </Tooltip>

              <Button
                size="small"
                variant="outlined"
                onClick={() => setRange(mealGraphHelper.getDefaultWeekRange(meals))}
                sx={{
                  height: 30,
                  minWidth: 42,
                  px: 1.25,
                  fontSize: 11.5,
                  fontWeight: 700,
                  borderRadius: 1.5,
                }}
              >
                7D
              </Button>
            </Stack>
          </Stack>

          {/* Summary Strip + Hover Readout */}
          <Stack
            direction="row"
            spacing={2}
            sx={{
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              px: 1.5,
              py: 1,
              borderRadius: 2,
              bgcolor: theme.palette.surface.card,
              border: '1px solid',
              borderColor: theme.palette.surface.borderSubtle,
            }}
          >
            <Stack direction="row" spacing={2.5} sx={{ flexWrap: 'wrap' }}>
              <Box>
                <Typography
                  variant="caption"
                  sx={{ fontSize: 11, color: theme.palette.surface.label, fontWeight: 500 }}
                >
                  Daily Avg
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 700, color: theme.palette.surface.value }}
                >
                  {summary.average} {currentTabMeta.unit}
                </Typography>
              </Box>
              <Box>
                <Typography
                  variant="caption"
                  sx={{ fontSize: 11, color: theme.palette.surface.label, fontWeight: 500 }}
                >
                  Peak Day
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 700, color: theme.palette.surface.value }}
                >
                  {summary.peak} {currentTabMeta.unit}
                </Typography>
              </Box>
              {targetVal !== null && (
                <Box>
                  <Typography
                    variant="caption"
                    sx={{ fontSize: 11, color: theme.palette.surface.label, fontWeight: 500 }}
                  >
                    Target
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: 700, color: theme.palette.surface.value }}
                  >
                    {targetVal} {currentTabMeta.unit}
                  </Typography>
                </Box>
              )}
            </Stack>

            {hoveredPoint ? (
              <Typography variant="caption" sx={{ fontWeight: 600 }}>
                {hoveredPoint.label}: {hoveredPoint.calories} kcal · P {hoveredPoint.protein}g · C{' '}
                {hoveredPoint.carbs}g · F {hoveredPoint.fat}g
              </Typography>
            ) : activeTab === 'all' ? (
              <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                {[
                  { label: 'protein', color: chartColors.primary },
                  { label: 'carbs', color: chartColors.secondary },
                  { label: 'fat', color: chartColors.tertiary },
                ].map((item) => (
                  <Stack key={item.label} direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        bgcolor: item.color,
                      }}
                    />
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ textTransform: 'capitalize', fontSize: 11 }}
                    >
                      {item.label}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            ) : null}
          </Stack>

          {/* Responsive Monochrome SVG Chart (no horizontal scrollbar) */}
          {points.length === 0 ? (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ py: 6, textAlign: 'center' }}
            >
              Invalid date range selected.
            </Typography>
          ) : (
            <Box sx={{ width: '100%', flex: 1, minHeight: 0, overflow: 'hidden' }}>
              <Box
                component="svg"
                viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                preserveAspectRatio="none"
                sx={{
                  width: '100%',
                  height: '100%',
                  minHeight: 165,
                  display: 'block',
                }}
              >
                {/* Horizontal grid lines */}
                {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
                  const y = padTop + innerH * (1 - ratio)
                  const val = Math.round(maxVal * ratio)
                  return (
                    <g key={ratio}>
                      <line
                        x1={padLeft}
                        x2={chartWidth - padRight}
                        y1={y}
                        y2={y}
                        stroke="currentColor"
                        strokeOpacity={0.09}
                      />
                      <text
                        x={padLeft - 8}
                        y={y + 4}
                        textAnchor="end"
                        fontSize={10}
                        fill="currentColor"
                        opacity={0.55}
                      >
                        {val}
                      </text>
                    </g>
                  )
                })}

                {/* Target reference line */}
                {targetY !== null && targetY >= padTop && targetY <= padTop + innerH && (
                  <line
                    x1={padLeft}
                    x2={chartWidth - padRight}
                    y1={targetY}
                    y2={targetY}
                    stroke={chartColors.targetLine}
                    strokeWidth={1.5}
                    strokeDasharray="5 4"
                  />
                )}

                {/* Bars */}
                {points.map((point, idx) => {
                  const xCenter = padLeft + barStep * idx + barStep / 2
                  const x = xCenter - barWidth / 2
                  const showLabel =
                    points.length <= 15
                      ? idx % 2 === 0 || idx === points.length - 1
                      : idx % Math.ceil(points.length / 8) === 0

                  if (activeTab === 'all') {
                    const pH = (point.protein / maxVal) * innerH
                    const cH = (point.carbs / maxVal) * innerH
                    const fH = (point.fat / maxVal) * innerH
                    const base = padTop + innerH
                    return (
                      <g
                        key={point.date}
                        style={{ cursor: 'pointer' }}
                        onMouseEnter={() => setHoveredPoint(point)}
                        onMouseLeave={() => setHoveredPoint(null)}
                      >
                        <rect
                          x={x}
                          y={base - pH}
                          width={barWidth}
                          height={Math.max(pH, 0)}
                          fill={chartColors.primary}
                          opacity={hoveredPoint?.date === point.date ? 1 : 0.9}
                          rx={2}
                        />
                        <rect
                          x={x}
                          y={base - pH - cH}
                          width={barWidth}
                          height={Math.max(cH, 0)}
                          fill={chartColors.secondary}
                          opacity={hoveredPoint?.date === point.date ? 1 : 0.9}
                          rx={2}
                        />
                        <rect
                          x={x}
                          y={base - pH - cH - fH}
                          width={barWidth}
                          height={Math.max(fH, 0)}
                          fill={chartColors.tertiary}
                          opacity={hoveredPoint?.date === point.date ? 1 : 0.9}
                          rx={2}
                        />
                        {showLabel && (
                          <text
                            x={xCenter}
                            y={chartHeight - 8}
                            textAnchor="middle"
                            fontSize={10}
                            fill="currentColor"
                            opacity={0.65}
                          >
                            {point.label}
                          </text>
                        )}
                      </g>
                    )
                  }

                  const value = mealGraphHelper.getPointValue(point, activeTab)
                  const barH = (value / maxVal) * innerH
                  const y = padTop + innerH - barH

                  return (
                    <g
                      key={point.date}
                      style={{ cursor: 'pointer' }}
                      onMouseEnter={() => setHoveredPoint(point)}
                      onMouseLeave={() => setHoveredPoint(null)}
                    >
                      <rect
                        x={x}
                        y={y}
                        width={barWidth}
                        height={Math.max(barH, 0)}
                        fill={chartColors.primary}
                        opacity={hoveredPoint?.date === point.date ? 1 : 0.85}
                        rx={3}
                      />
                      {showLabel && (
                        <text
                          x={xCenter}
                          y={chartHeight - 8}
                          textAnchor="middle"
                          fontSize={10}
                          fill="currentColor"
                          opacity={0.65}
                        >
                          {point.label}
                        </text>
                      )}
                    </g>
                  )
                })}
              </Box>
            </Box>
          )}
        </Stack>
      </CardContent>
    </Card>
  )
}

export default memo(UserNutritionChart)
