import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { createAsyncThunk } from '@reduxjs/toolkit'


export const STATIC_ACCESS_TOKEN = 'flexmantra-dev-access-token'

export const loginThunk = createAsyncThunk<
  any,
  { payload: any; endpoint: string },
  { rejectValue: string }
>('auth/login', async ({ payload, endpoint: _endpoint }, { rejectWithValue }) => {
  try {
    if (!payload?.token || payload.token !== STATIC_ACCESS_TOKEN) {
      return rejectWithValue('Invalid or missing access token')
    }

    const data = {
      message: 'User has been fetched',
      success: true,
      data: {
        id: 'surjojati@gmail.com',
        email: 'surjojati@gmail.com',
        role: 'admin',
        name: 'surjo jati',
      },
    }
    return data
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Network error')
  }
})


export interface AuthUser {
  id: string
  email: string
  name?: string
  role?: string
}

export type StateType = 'idle' | 'pending' | 'success' | 'error'

export interface IAuthState {
  user: AuthUser | null
  isAuthenticated: boolean


  state: StateType
}

const initialState: IAuthState = {
  user: null,

  isAuthenticated: false,
  state: 'idle'
}

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(
      state,
      action: PayloadAction<{ user: AuthUser; token: string }>,
    ) {
      state.user = action.payload.user
      state.isAuthenticated = true
      state.state = 'success'
    },
    setUser(state, action: PayloadAction<AuthUser>) {
      state.user = action.payload
    },
    logout(state) {
      state.user = null
      state.isAuthenticated = false
      state.state = 'error'
    },
    setState(state, action: PayloadAction<StateType>) {
      state.state = action.payload
    }
  },
  extraReducers: (builder) => {
    builder.addCase(loginThunk.pending, (state) => {
      state.state = "pending"
    });
    builder.addCase(loginThunk.fulfilled, (state, action) => {
      state.state = "success";
      state.user = action.payload.data;
      state.isAuthenticated = true;

    }),
      builder.addCase(loginThunk.rejected, (state) => {
        state.state = "error";
        state.user = null;
        state.isAuthenticated = false;
      })
  }
})

export const { setCredentials, setUser, logout, setState } = authSlice.actions
export default authSlice.reducer

export const selectCurrentUser = (state: { auth: IAuthState }) => state.auth.user

export const selectIsAuthenticated = (state: { auth: IAuthState }) =>
  state.auth.isAuthenticated
