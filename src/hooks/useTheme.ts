import { useCallback, useEffect, useState } from 'react'
import site from '../content/site.json'

export type ThemeMode = 'light' | 'dark'

export const DEFAULT_THEME: ThemeMode = site.theme === 'dark' ? 'dark' : 'light'

let currentTheme: ThemeMode = DEFAULT_THEME
const listeners = new Set<(theme: ThemeMode) => void>()

function applyTheme(nextTheme: ThemeMode) {
  currentTheme = nextTheme
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('dark', nextTheme === 'dark')
  }
  listeners.forEach((listener) => listener(nextTheme))
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(currentTheme)

  useEffect(() => {
    listeners.add(setTheme)
    return () => {
      listeners.delete(setTheme)
    }
  }, [])

  const toggleTheme = useCallback(() => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark')
  }, [])

  return { theme, toggleTheme }
}
