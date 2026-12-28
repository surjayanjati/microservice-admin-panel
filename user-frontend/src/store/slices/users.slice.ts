import { createAsyncThunk, createSlice, type PayloadAction, type WithSlice } from '@reduxjs/toolkit'
import { rootReducer } from '@flexmantra/store'
import type { IDashboardUser } from '../../pages/dashboard/interface/interface'
import { userService } from '../../pages/dashboard/user.factory'

export type UserItem = IDashboardUser

export const fetchUsersThunk = createAsyncThunk<
  UserItem[],
  string | void,
  { rejectValue: string }
>('users/fetch', async (query, { rejectWithValue }) => {
  try {
    const res = await userService.fetchUsers(typeof query === 'string' ? query : undefined)
    if (!res.success) {
      return rejectWithValue(res.message || 'Failed to fetch users')
    }
    return res.data
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch users')
  }
})

export interface UsersState {
  list: UserItem[]
  searchQuery: string
  loading: boolean
  error: string | null
}

const initialState: UsersState = {
  list: [],
  searchQuery: '',
  loading: false,
  error: null,
}

export const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUsers(state, action: PayloadAction<UserItem[]>) {
      state.list = action.payload
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsersThunk.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchUsersThunk.fulfilled, (state, action) => {
        state.loading = false
        state.list = action.payload
      })
      .addCase(fetchUsersThunk.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload ?? action.error.message ?? 'Failed to fetch users'
      })
  },
  selectors: {
    selectUsersList: (state) => state.list,
    selectUsersSearchQuery: (state) => state.searchQuery,
    selectUsersLoading: (state) => state.loading,
    selectUsersError: (state) => state.error,
  },
})

declare module '@flexmantra/store' {
  export interface LazyLoadedSlices extends WithSlice<typeof usersSlice> {}
}

export const injectedUsersSlice = usersSlice.injectInto(rootReducer)

export const { setUsers, setSearchQuery } = usersSlice.actions
export const {
  selectUsersList,
  selectUsersSearchQuery,
  selectUsersLoading,
  selectUsersError,
} = injectedUsersSlice.selectors
