export const ACCESS_TOKEN_KEY = 'accessToken'

export function setStorageItem<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return
  try {
    const serialized = typeof value === 'string' ? value : JSON.stringify(value)
    window.localStorage.setItem(key, serialized)
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function getStorageItem<T = string>(key: string): T | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(key)
    if (raw === null) return null
    try {
      return JSON.parse(raw) as T
    } catch {
      return raw as unknown as T
    }
  } catch {
    return null
  }
}

export function removeStorageItem(key: string): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.removeItem(key)
  } catch {
    // Ignore storage errors
  }
}

export function clearStorage(): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.clear()
  } catch {
    // Ignore storage errors
  }
}
