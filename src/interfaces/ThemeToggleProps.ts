import type { ThemeMode } from '../hooks/useTheme'

export interface ThemeToggleProps {
  theme: ThemeMode
  onToggle: () => void
  lightLabel: string
  darkLabel: string
  testId?: string
}
