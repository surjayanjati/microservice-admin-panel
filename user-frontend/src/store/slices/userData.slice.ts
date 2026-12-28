import { createAsyncThunk, createSlice, type PayloadAction, type WithSlice } from '@reduxjs/toolkit'
import { rootReducer } from '@flexmantra/store'
import type { IUserDetailsResponse } from '../../pages/dashboard/interface/user.interface'
import type {
  IUserDataRecord,
  IUserInfo,
  IUserMeal,
  IUserTarget,
} from '../../pages/dashboard/interface/userData.interface'

export interface FetchUserDataPayload {
  publicId: string
  fetchUserById: (publicId: string) => Promise<IUserDetailsResponse>
}

export const fetchUserDataThunk = createAsyncThunk<
  { publicId: string } & IUserDataRecord,
  FetchUserDataPayload,
  { rejectValue: string }
>('userData/fetchById', async ({ publicId, fetchUserById }, { rejectWithValue }) => {
  try {
    const res = await fetchUserById(publicId)
    if (!res.success || !res.data) {
      return rejectWithValue(res.message || 'No user details found for this user')
    }
    return { publicId, ...res.data }
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch user details')
  }
})

export interface UserDataState {
  selectedPublicId: string | null
  userInfo: IUserInfo | null
  target: IUserTarget | null
  meals: IUserMeal[]
  loading: boolean
  error: string | null
}

const initialState: UserDataState = {
  selectedPublicId: null,
  userInfo: null,
  target: null,
  meals: [],
  loading: false,
  error: null,
}

export const userDataSlice = createSlice({
  name: 'userData',
  initialState,
  reducers: {
    setSelectedPublicId(state, action: PayloadAction<string | null>) {
      state.selectedPublicId = action.payload
    },
    setUserData(state, action: PayloadAction<IUserDataRecord>) {
      state.userInfo = action.payload.userInfo
      state.target = action.payload.target
      state.meals = action.payload.meals
      state.error = null
    },
    clearUserData(state) {
      state.selectedPublicId = null
      state.userInfo = null
      state.target = null
      state.meals = []
      state.loading = false
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserDataThunk.pending, (state, action) => {
        state.selectedPublicId = action.meta.arg.publicId
        state.userInfo = null
        state.target = null
        state.meals = []
        state.loading = true
        state.error = null
      })
      .addCase(fetchUserDataThunk.fulfilled, (state, action) => {
        if (state.selectedPublicId !== action.payload.publicId) return
        state.loading = false
        state.userInfo = action.payload.userInfo
        state.target = action.payload.target
        state.meals = action.payload.meals
      })
      .addCase(fetchUserDataThunk.rejected, (state, action) => {
        if (state.selectedPublicId !== action.meta.arg.publicId) return
        state.loading = false
        state.userInfo = null
        state.target = null
        state.meals = []
        state.error = action.payload ?? action.error.message ?? 'Failed to fetch user details'
      })
  },
  selectors: {
    selectSelectedPublicId: (state) => state.selectedPublicId,
    selectUserInfo: (state) => state.userInfo,
    selectUserTarget: (state) => state.target,
    selectUserMeals: (state) => state.meals,
    selectUserDataLoading: (state) => state.loading,
    selectUserDataError: (state) => state.error,
  },
})

declare module '@flexmantra/store' {
  export interface LazyLoadedSlices extends WithSlice<typeof userDataSlice> {}
}

export const injectedUserDataSlice = userDataSlice.injectInto(rootReducer)

export const { setSelectedPublicId, setUserData, clearUserData } = userDataSlice.actions
export const {
  selectSelectedPublicId,
  selectUserInfo,
  selectUserTarget,
  selectUserMeals,
  selectUserDataLoading,
  selectUserDataError,
} = injectedUserDataSlice.selectors
