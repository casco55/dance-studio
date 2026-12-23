import { resolveTestId } from '../helpers/resolveTestId'
import type { HeroHighlightBadgeProps } from '../interfaces/HeroHighlightBadgeProps'
import { ContentIcon } from './ContentIcon'

export function HeroHighlightBadge({ label, icon, testId }: HeroHighlightBadgeProps) {
  const id = resolveTestId(testId, 'hero-highlight', label)

  return (
    <div
      id={id}
      data-testid={id}
      className="inline-flex items-center gap-2 rounded-full border border-outline-variant bg-surface/80 px-3.5 py-1.5 text-body-sm text-on-surface-variant"
    >
      <ContentIcon name={icon} className="h-3.5 w-3.5 text-secondary" />
      <span>{label}</span>
    </div>
  )
}
