import type { IMealMicros, IUserMeal } from '../interface/userData.interface'

export interface DailyMealSummary {
  date: string
  mealCount: number
  ingredientCount: number
  totalCalories: number
  totalProtein: number
  totalCarbs: number
  totalFat: number
  micros: IMealMicros
}

const EMPTY_MICROS: IMealMicros = {
  vitaminA: 0,
  vitaminC: 0,
  vitaminD: 0,
  vitaminB12: 0,
  calcium: 0,
  iron: 0,
  magnesium: 0,
  potassium: 0,
  zinc: 0,
  sodium: 0,
  fiber: 0,
  sugar: 0,
}

export class MealDailyHelper {
  getDefaultDate(meals: IUserMeal[]): string {
    const latestMs = meals.reduce((max, m) => {
      const t = Date.parse(m.loggedAt)
      return Number.isNaN(t) ? max : Math.max(max, t)
    }, Date.now())
    return new Date(latestMs).toISOString().slice(0, 10)
  }

  shiftDate(isoDate: string, deltaDays: number): string {
    const d = new Date(`${isoDate}T00:00:00Z`)
    if (Number.isNaN(d.getTime())) return isoDate
    d.setUTCDate(d.getUTCDate() + deltaDays)
    return d.toISOString().slice(0, 10)
  }

  getMealsForDate(meals: IUserMeal[], isoDate: string): IUserMeal[] {
    return meals
      .filter((m) => m.loggedAt.slice(0, 10) === isoDate)
      .sort((a, b) => a.loggedAt.localeCompare(b.loggedAt))
  }

  getDailySummary(dayMeals: IUserMeal[], date: string): DailyMealSummary {
    const micros: IMealMicros = { ...EMPTY_MICROS }
    let totalCalories = 0
    let totalProtein = 0
    let totalCarbs = 0
    let totalFat = 0
    let ingredientCount = 0

    for (const meal of dayMeals) {
      totalCalories += meal.totalCalories || 0
      totalProtein += meal.totalProtein || 0
      totalCarbs += meal.totalCarbs || 0
      totalFat += meal.totalFat || 0
      ingredientCount += meal.ingredients?.length || 0

      for (const ing of meal.ingredients || []) {
        if (!ing.micros) continue
        (Object.keys(EMPTY_MICROS) as Array<keyof IMealMicros>).forEach((key) => {
          micros[key] = Number((micros[key] + (ing.micros[key] || 0)).toFixed(1))
        })
      }
    }

    return {
      date,
      mealCount: dayMeals.length,
      ingredientCount,
      totalCalories: Math.round(totalCalories),
      totalProtein: Math.round(totalProtein),
      totalCarbs: Math.round(totalCarbs),
      totalFat: Math.round(totalFat),
      micros,
    }
  }

  getMealQuantityLabel(meal: IUserMeal): string {
    const count = meal.ingredients?.length || 0
    return `${count} ${count === 1 ? 'item' : 'items'}`
  }

  formatMealTime(loggedAt: string): string {
    const d = new Date(loggedAt)
    if (Number.isNaN(d.getTime())) return ''
    return d.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'UTC',
    })
  }
}

export const mealDailyHelper = new MealDailyHelper()
