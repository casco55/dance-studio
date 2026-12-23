import { FiMoon, FiSun } from 'react-icons/fi'
import { resolveTestId } from '../helpers/resolveTestId'
import type { ThemeToggleProps } from '../interfaces/ThemeToggleProps'

export function ThemeToggle({
  theme,
  onToggle,
  lightLabel,
  darkLabel,
  testId,
}: ThemeToggleProps) {
  const isDark = theme === 'dark'
  const id = resolveTestId(testId, 'theme', 'toggle')

  return (
    <button
      type="button"
      id={id}
      data-testid={id}
      onClick={onToggle}
      aria-label={isDark ? darkLabel : lightLabel}
      aria-pressed={isDark}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant bg-surface text-on-surface transition-transform duration-300 hover:scale-105 hover:border-secondary hover:text-primary cursor-pointer"
    >
      {isDark ? (
        <FiSun className="h-4 w-4 transition-transform duration-300" aria-hidden="true" />
      ) : (
        <FiMoon className="h-4 w-4 transition-transform duration-300" aria-hidden="true" />
      )}
    </button>
  )
}
