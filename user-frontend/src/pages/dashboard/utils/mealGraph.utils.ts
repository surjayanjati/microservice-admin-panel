import type { IUserMeal, IUserTarget } from '../interface/userData.interface'

export type MacroTabKey = 'all' | 'protein' | 'carbs' | 'fat' | 'calories'

export interface DateRange {
  startDate: string // YYYY-MM-DD
  endDate: string   // YYYY-MM-DD
}

export interface DailyMacroPoint {
  date: string
  label: string
  calories: number
  protein: number
  carbs: number
  fat: number
}

export interface GraphSummary {
  total: number
  average: number
  peak: number
  daysCount: number
}

export class MealGraphHelper {
  static readonly TABS: Array<{ key: MacroTabKey; label: string; unit: string }> = [
    { key: 'all', label: 'All Macros', unit: 'g' },
    { key: 'protein', label: 'Protein', unit: 'g' },
    { key: 'carbs', label: 'Carbs', unit: 'g' },
    { key: 'fat', label: 'Fat', unit: 'g' },
    { key: 'calories', label: 'Calories', unit: 'kcal' },
  ]

  static toIsoDate(date: Date): string {
    return date.toISOString().slice(0, 10)
  }

  static formatShortLabel(isoDate: string): string {
    const parsed = new Date(`${isoDate}T00:00:00Z`)
    if (Number.isNaN(parsed.getTime())) return isoDate
    return parsed.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      timeZone: 'UTC',
    })
  }

  getDefaultWeekRange(meals: IUserMeal[]): DateRange {
    const latestMs = meals.reduce((max, m) => {
      const t = Date.parse(m.loggedAt)
      return Number.isNaN(t) ? max : Math.max(max, t)
    }, Date.now())

    const end = new Date(latestMs)
    const start = new Date(end)
    start.setUTCDate(end.getUTCDate() - 6)

    return {
      startDate: MealGraphHelper.toIsoDate(start),
      endDate: MealGraphHelper.toIsoDate(end),
    }
  }

  shiftRange(range: DateRange, deltaDays: number): DateRange {
    const start = new Date(`${range.startDate}T00:00:00Z`)
    const end = new Date(`${range.endDate}T00:00:00Z`)
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      return range
    }
    start.setUTCDate(start.getUTCDate() + deltaDays)
    end.setUTCDate(end.getUTCDate() + deltaDays)
    return {
      startDate: MealGraphHelper.toIsoDate(start),
      endDate: MealGraphHelper.toIsoDate(end),
    }
  }

  aggregateByDay(meals: IUserMeal[], range: DateRange): DailyMacroPoint[] {
    const start = new Date(`${range.startDate}T00:00:00Z`)
    const end = new Date(`${range.endDate}T00:00:00Z`)
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || start > end) {
      return []
    }

    const totalsByDay = new Map<
      string,
      { calories: number; protein: number; carbs: number; fat: number }
    >()

    for (const meal of meals) {
      const dayKey = meal.loggedAt.slice(0, 10)
      if (dayKey < range.startDate || dayKey > range.endDate) continue
      const prev = totalsByDay.get(dayKey) ?? {
        calories: 0,
        protein: 0,
        carbs: 0,
        fat: 0,
      }
      totalsByDay.set(dayKey, {
        calories: prev.calories + (meal.totalCalories || 0),
        protein: prev.protein + (meal.totalProtein || 0),
        carbs: prev.carbs + (meal.totalCarbs || 0),
        fat: prev.fat + (meal.totalFat || 0),
      })
    }

    const points: DailyMacroPoint[] = []
    const cursor = new Date(start)
    let guard = 0
    while (cursor <= end && guard < 366) {
      const iso = MealGraphHelper.toIsoDate(cursor)
      const dayTotals = totalsByDay.get(iso) ?? {
        calories: 0,
        protein: 0,
        carbs: 0,
        fat: 0,
      }
      points.push({
        date: iso,
        label: MealGraphHelper.formatShortLabel(iso),
        calories: Math.round(dayTotals.calories),
        protein: Math.round(dayTotals.protein),
        carbs: Math.round(dayTotals.carbs),
        fat: Math.round(dayTotals.fat),
      })
      cursor.setUTCDate(cursor.getUTCDate() + 1)
      guard += 1
    }

    return points
  }

  getPointValue(point: DailyMacroPoint, metric: MacroTabKey): number {
    if (metric === 'all') {
      return point.protein + point.carbs + point.fat
    }
    return point[metric]
  }

  getTargetValue(target: IUserTarget | null, metric: MacroTabKey): number | null {
    if (!target) return null
    if (metric === 'all') return target.protein + target.carbs + target.fat
    if (metric === 'calories') return target.dailyCalories
    return target[metric]
  }

  getSummary(points: DailyMacroPoint[], metric: MacroTabKey): GraphSummary {
    if (!points.length) {
      return { total: 0, average: 0, peak: 0, daysCount: 0 }
    }
    const values = points.map((p) => this.getPointValue(p, metric))
    const total = values.reduce((sum, v) => sum + v, 0)
    const peak = Math.max(...values, 0)
    return {
      total: Math.round(total),
      average: Math.round(total / points.length),
      peak: Math.round(peak),
      daysCount: points.length,
    }
  }
}

export const mealGraphHelper = new MealGraphHelper()
