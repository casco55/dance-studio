import { resolveTestId } from '../../helpers/resolveTestId'
import type { ScheduleDayGroupProps } from '../../interfaces/ScheduleDayGroupProps'
import { ScheduleSessionRow } from './ScheduleSessionRow'

export function ScheduleDayGroup({
  dayFull,
  sessions,
  reserveLabel,
  sessionWordSingular,
  sessionWordPlural,
  testId,
}: ScheduleDayGroupProps) {
  const id = resolveTestId(testId, 'schedule-group', dayFull)

  return (
    <div id={id} data-testid={id} className="flex flex-col gap-3">
      <div className="flex items-center gap-4">
        <h2 className="font-display text-headline-md font-medium text-on-background">{dayFull}</h2>
        <span className="h-px flex-1 bg-outline-variant" aria-hidden="true" />
        <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
          {sessions.length} {sessions.length === 1 ? sessionWordSingular : sessionWordPlural}
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {sessions.map((session) => (
          <ScheduleSessionRow
            key={session.testId ?? `${dayFull}-${session.time}-${session.title}`}
            {...session}
            reserveLabel={reserveLabel}
          />
        ))}
      </div>
    </div>
  )
}
