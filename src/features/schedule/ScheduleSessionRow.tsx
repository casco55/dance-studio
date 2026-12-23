import { FiArrowRight, FiMapPin, FiUser } from 'react-icons/fi'
import { resolveTestId } from '../../helpers/resolveTestId'
import type { ScheduleSessionRowProps } from '../../interfaces/ScheduleSessionRowProps'
import { TransitionLink } from '../../components/TransitionLink'

export function ScheduleSessionRow({
  dayFull,
  time,
  duration,
  title,
  style,
  level,
  instructor,
  studio,
  spots,
  reserveLabel,
  testId,
}: ScheduleSessionRowProps) {
  const id = resolveTestId(testId, 'session', `${dayFull}-${title}`)

  return (
    <article
      id={id}
      data-testid={id}
      className="elan-card-lift grid grid-cols-1 items-center gap-4 rounded-xl border border-outline-variant bg-surface p-5 md:grid-cols-12"
    >
      <div className="md:col-span-2">
        <p className="font-mono text-mono-md font-medium text-primary">{time}</p>
        <p className="mt-0.5 font-mono text-mono-sm uppercase text-on-surface-variant">
          {duration}
        </p>
      </div>

      <div className="md:col-span-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-primary-container px-2.5 py-0.5 font-mono text-mono-sm uppercase text-on-primary-container">
            {style}
          </span>
          <span className="rounded-full bg-secondary-container px-2.5 py-0.5 font-mono text-mono-sm uppercase text-on-secondary-container">
            {level}
          </span>
        </div>
        <h3 className="mt-2 font-display text-headline-sm font-medium text-on-surface">{title}</h3>
      </div>

      <div className="flex flex-col gap-1 text-body-sm text-on-surface-variant md:col-span-3">
        <span className="inline-flex items-center gap-1.5 text-on-surface">
          <FiUser className="h-3.5 w-3.5 text-secondary" aria-hidden="true" />
          <span>{instructor}</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <FiMapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          <span>{studio}</span>
        </span>
      </div>

      <div className="flex items-center justify-between gap-3 md:col-span-2 md:flex-col md:items-end">
        <span className="font-mono text-mono-sm text-secondary">{spots}</span>
        <TransitionLink
          to="/contact"
          state={{
            preferredStyle: style,
            note: `Trial request for ${title} (${dayFull} at ${time}, ${studio})`,
          }}
          testId={`${id}-reserve`}
          className="elan-cta-stage inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-body-sm font-medium text-on-primary hover:bg-primary-hover"
        >
          <span>{reserveLabel}</span>
          <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </TransitionLink>
      </div>
    </article>
  )
}
