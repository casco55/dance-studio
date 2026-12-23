import { resolveTestId } from '../helpers/resolveTestId'
import type { MiniScheduleItemProps } from '../interfaces/MiniScheduleItemProps'

export function MiniScheduleItem({
  day,
  time,
  title,
  meta,
  testId,
}: MiniScheduleItemProps) {
  const id = resolveTestId(testId, 'mini-schedule', `${day}-${title}`)

  return (
    <div
      id={id}
      data-testid={id}
      className="flex flex-col gap-2 rounded-xl border border-outline-variant bg-surface p-5 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-center gap-4">
        <span className="inline-flex w-14 shrink-0 justify-center rounded-md bg-secondary-container px-2.5 py-1.5 font-mono text-mono-sm uppercase text-on-secondary-container">
          {day}
        </span>
        <div>
          <p className="font-display text-headline-sm font-medium text-on-surface">{title}</p>
          <p className="text-body-sm text-on-surface-variant">{meta}</p>
        </div>
      </div>
      <p className="font-mono text-mono-md text-primary">{time}</p>
    </div>
  )
}
