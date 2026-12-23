import { resolveTestId } from '../../helpers/resolveTestId'
import type { FooterHoursItemProps } from '../../interfaces/FooterHoursItemProps'

export function FooterHoursItem({ days, time, testId }: FooterHoursItemProps) {
  const id = resolveTestId(testId, 'footer-hours', days)

  return (
    <div
      id={id}
      data-testid={id}
      className="flex items-center justify-between gap-4 border-b border-outline-variant py-2 text-body-sm last:border-b-0"
    >
      <span className="font-mono text-mono-sm uppercase text-on-surface-variant">{days}</span>
      <span className="text-on-surface">{time}</span>
    </div>
  )
}
