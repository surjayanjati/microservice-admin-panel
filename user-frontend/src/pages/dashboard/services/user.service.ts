import usersData from '../../../static/users.json'
import userDetailsData from '../../../static/userDetails.json'
import type { IDashboardUser } from '../interface/interface'
import type {
  IUserDetailsResponse,
  IUserService,
  IUsersResponse,
} from '../interface/user.interface'
import type { IUserDataRecord } from '../interface/userData.interface'

const staticUserDetails = userDetailsData as Record<string, IUserDataRecord>

export class UserService implements IUserService {
  fetchUsers = async (query?: string): Promise<IUsersResponse> => {
    try {
      const delay = query !== undefined ? 800 : 5000
      return await new Promise<IUsersResponse>((resolve) => {
        setTimeout(() => {
          const allUsers = usersData as IDashboardUser[]
          const cleanQuery = query?.trim().toLowerCase() || ''
          const filtered = cleanQuery
            ? allUsers.filter(
                (u) =>
                  u.name.toLowerCase().includes(cleanQuery) ||
                  u.email.toLowerCase().includes(cleanQuery),
              )
            : allUsers

          resolve({
            success: true,
            data: filtered,
            message: 'Users fetched successfully',
          })
        }, delay)
      })
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : 'Failed to fetch users')
    }
  }

  fetchUserById = async (publicId: string): Promise<IUserDetailsResponse> => {
    try {
      return await new Promise<IUserDetailsResponse>((resolve) => {
        setTimeout(() => {
          const record = staticUserDetails[publicId]
          if (!record) {
            resolve({
              success: false,
              data: null,
              message: 'No user details found for this user',
            })
            return
          }
          resolve({
            success: true,
            data: record,
            message: 'User details fetched successfully',
          })
        }, 3000)
      })
    } catch (error) {
      throw new Error(
        error instanceof Error ? error.message : 'Failed to fetch user details',
      )
    }
  }
}
