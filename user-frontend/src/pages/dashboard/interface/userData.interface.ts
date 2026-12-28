export interface IUserSubscription {
  planName: string
  status: 'active' | 'expired' | 'cancelled'
  startDate: string
  endDate: string
  amount: number
  currency: string
  paymentProvider?: string
}

export interface IUserInfo {
  publicId: string
  name: string
  email: string
  userDescription: string
  isPremium: boolean
  age?: number
  gender?: string
  heightCm?: number
  weightKg?: number
  activityLevel?: string
  dietaryPreference?: string
  allergies?: string[]
  subscription?: IUserSubscription | null
  createdAt?: string
  updatedAt?: string
}

export interface IUserTarget {
  dailyCalories: number
  protein: number
  carbs: number
  fat: number
  fiber: number
  waterLiters: number
  goalType: 'fat_loss' | 'muscle_gain' | 'maintenance'
  targetWeightKg: number
}

export interface IMealMicros {
  vitaminA: number
  vitaminC: number
  vitaminD: number
  vitaminB12: number
  calcium: number
  iron: number
  magnesium: number
  potassium: number
  zinc: number
  sodium: number
  fiber: number
  sugar: number
}

export interface IMealIngredient {
  name: string
  quantity: number
  unit: string
  calories: number
  protein: number
  carbs: number
  fat: number
  micros: IMealMicros
}

export interface IUserMeal {
  id: string
  mealName: string
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack'
  status: 'processing' | 'succeeded' | 'failed'
  imageUrl?: string
  loggedAt: string
  totalCalories: number
  totalProtein: number
  totalCarbs: number
  totalFat: number
  ingredients: IMealIngredient[]
}

export interface IUserDataRecord {
  userInfo: IUserInfo
  target: IUserTarget | null
  meals: IUserMeal[]
}
