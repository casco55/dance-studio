import { resolveTestId } from '../helpers/resolveTestId'
import type { YouthTrackCardProps } from '../interfaces/YouthTrackCardProps'

export function YouthTrackCard({
  ageRange,
  title,
  cadence,
  summary,
  delayClass = '',
  testId,
}: YouthTrackCardProps) {
  const id = resolveTestId(testId, 'youth-track', title)

  return (
    <article
      id={id}
      data-testid={id}
      className={`reveal-on-scroll ${delayClass} elan-card-lift rounded-xl border border-outline-variant bg-surface p-6`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-primary-container px-3 py-1 font-mono text-mono-sm uppercase text-on-primary-container">
          {ageRange}
        </span>
        <span className="font-mono text-mono-sm uppercase text-on-surface-variant">{cadence}</span>
      </div>
      <h3 className="mt-4 font-display text-headline-sm font-medium text-on-surface">{title}</h3>
      <p className="mt-2 text-body-sm text-on-surface-variant">{summary}</p>
    </article>
  )
}
