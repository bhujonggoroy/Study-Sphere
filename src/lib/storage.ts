import { useCallback, useState } from 'react'

/** Read JSON from localStorage; fall back safely if missing, corrupt or blocked. */
export function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function writeJson(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false // storage full or blocked (e.g. private mode)
  }
}

/** useState that persists to localStorage. Returns [value, set, saveFailed]. */
export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => readJson(key, initial))
  const [failed, setFailed] = useState(false)
  const set = useCallback((next: T) => {
    setValue(next)
    setFailed(!writeJson(key, next))
  }, [key])
  return [value, set, failed] as const
}
