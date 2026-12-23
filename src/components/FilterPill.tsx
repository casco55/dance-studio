import { resolveTestId } from '../helpers/resolveTestId'
import type { FilterPillProps } from '../interfaces/FilterPillProps'

export function FilterPill({ label, active, onClick, testId }: FilterPillProps) {
  const id = resolveTestId(testId, 'filter', label)

  return (
    <button
      type="button"
      id={id}
      data-testid={id}
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full border px-4 py-2 font-mono text-mono-sm uppercase transition-all duration-200 cursor-pointer ${
        active
          ? 'border-primary bg-primary text-on-primary shadow-xs'
          : 'border-outline-variant bg-surface text-on-surface-variant hover:border-secondary hover:text-on-surface'
      }`}
    >
      {label}
    </button>
  )
}
