export interface IDashboardUser {
  publicId: string
  name: string
  email: string
  role?: string
  status?: 'active' | 'inactive'
}
