import { FiArrowRight, FiClock } from 'react-icons/fi'
import { resolveTestId } from '../helpers/resolveTestId'
import type { ProgramDetailCardProps } from '../interfaces/ProgramDetailCardProps'
import { ChecklistItem } from './ChecklistItem'
import { TransitionLink } from './TransitionLink'

export function ProgramDetailCard({
  title,
  level,
  duration,
  footwear,
  footwearLabel,
  summary,
  focusPoints,
  image,
  imageAlt,
  ctaScheduleLabel,
  ctaTrialLabel,
  delayClass = '',
  testId,
}: ProgramDetailCardProps) {
  const id = resolveTestId(testId, 'program', title)

  return (
    <article
      id={id}
      data-testid={id}
      className={`group reveal-on-scroll ${delayClass} elan-card-lift flex flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface`}
    >
      <div className="relative aspect-16/10 overflow-hidden bg-surface-container">
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          className="elan-image-zoom h-full w-full object-cover"
        />
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1 font-mono text-mono-sm uppercase text-on-background backdrop-blur-xs">
          <FiClock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          <span>{duration}</span>
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className="font-mono text-mono-sm uppercase text-secondary">{level}</p>
        <h3 className="mt-2 font-display text-headline-md font-medium text-on-surface">{title}</h3>
        <p className="mt-3 text-body-md text-on-surface-variant">{summary}</p>

        <div className="mt-5 rounded-lg bg-surface-container px-4 py-3">
          <p className="font-mono text-mono-sm uppercase text-on-surface-variant">
            {footwearLabel}
          </p>
          <p className="mt-1 text-body-sm font-medium text-on-surface">{footwear}</p>
        </div>

        <ul className="mt-5 flex flex-1 flex-col gap-2">
          {focusPoints.map((point, index) => (
            <ChecklistItem key={point} text={point} testId={`${id}-focus-${index + 1}`} />
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-outline-variant pt-5">
          <TransitionLink
            to="/contact"
            state={{ preferredStyle: title }}
            testId={`${id}-trial-cta`}
            className="elan-cta-stage inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-body-sm font-medium text-on-primary hover:bg-primary-hover"
          >
            <span>{ctaTrialLabel}</span>
            <FiArrowRight className="h-4 w-4" aria-hidden="true" />
          </TransitionLink>
          <TransitionLink
            to="/schedule"
            state={{ preferredStyle: title }}
            testId={`${id}-schedule-cta`}
            className="inline-flex items-center rounded-full border border-outline-variant px-4 py-2.5 text-body-sm font-medium text-on-surface transition-colors hover:border-secondary hover:text-primary"
          >
            {ctaScheduleLabel}
          </TransitionLink>
        </div>
      </div>
    </article>
  )
}
