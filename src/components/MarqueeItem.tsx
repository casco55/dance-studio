import { resolveTestId } from '../helpers/resolveTestId'
import type { MarqueeItemProps } from '../interfaces/MarqueeItemProps'

export function MarqueeItem({ label, duplicate = false, testId }: MarqueeItemProps) {
  const baseId = resolveTestId(testId, 'marquee', label)
  const id = duplicate ? `${baseId}-dup` : baseId

  return (
    <span
      id={id}
      data-testid={id}
      aria-hidden={duplicate || undefined}
      className="inline-flex items-center gap-6 px-4 font-mono text-mono-sm uppercase tracking-widest text-on-surface-variant"
    >
      <span>{label}</span>
      <span className="h-1.5 w-1.5 rounded-full bg-secondary" aria-hidden="true" />
    </span>
  )
}
