import type { IDashboardUser } from './interface'
import type { IUserDataRecord } from './userData.interface'

export interface IUsersResponse {
  success: boolean
  data: IDashboardUser[]
  message: string
}

export interface IUserDetailsResponse {
  success: boolean
  data: IUserDataRecord | null
  message: string
}

export interface IUserService {
  fetchUsers: (query?: string) => Promise<IUsersResponse>
  fetchUserById: (publicId: string) => Promise<IUserDetailsResponse>
}
