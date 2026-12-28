import { combineSlices, configureStore, type UnknownAction } from '@reduxjs/toolkit'
import { useDispatch, useSelector } from 'react-redux'
import { authSlice, logout, type IAuthState } from './slices/auth.slice.js'
import { clearStorage } from './utils/storage.js'

export interface LazyLoadedSlices {}

const combinedReducer = combineSlices(authSlice).withLazyLoadedSlices<LazyLoadedSlices>()

type CombinedState = ReturnType<typeof combinedReducer>

const resettableReducer = (state: CombinedState | undefined, action: UnknownAction): CombinedState => {
  if (logout.match(action)) {
    clearStorage()
    const fresh = combinedReducer(undefined, action)
    return {
      ...fresh,
      auth: {
        ...fresh.auth,
        state: 'error',
      },
    }
  }
  return combinedReducer(state, action)
}

export const rootReducer: typeof combinedReducer = Object.assign(
  resettableReducer,
  combinedReducer,
)

export const store = configureStore({
  reducer: rootReducer,
})

export type RootState = {
  auth: IAuthState
} & LazyLoadedSlices
export type AppDispatch = typeof store.dispatch

export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()

export * from './slices/auth.slice.js'
export * from './routes/routeguard.js'
export * from './utils/storage.js'
