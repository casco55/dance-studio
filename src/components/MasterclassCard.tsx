import { FiArrowUpRight } from 'react-icons/fi'
import { resolveTestId } from '../helpers/resolveTestId'
import type { MasterclassCardProps } from '../interfaces/MasterclassCardProps'
import { TransitionLink } from './TransitionLink'

export function MasterclassCard({
  date,
  title,
  guest,
  room,
  spots,
  ctaLabel,
  ctaTo,
  delayClass = '',
  testId,
}: MasterclassCardProps) {
  const id = resolveTestId(testId, 'masterclass', title)

  return (
    <article
      id={id}
      data-testid={id}
      className={`reveal-on-scroll ${delayClass} elan-card-lift flex flex-col justify-between rounded-xl border border-outline-variant bg-surface p-6`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-mono-sm uppercase text-primary">{date}</span>
          <span className="rounded-full bg-secondary-container px-2.5 py-0.5 font-mono text-mono-sm text-on-secondary-container">
            {spots}
          </span>
        </div>
        <h3 className="mt-3 font-display text-headline-sm font-medium text-on-surface">{title}</h3>
        <p className="mt-2 text-body-sm font-medium text-on-surface">{guest}</p>
        <p className="mt-1 text-body-sm text-on-surface-variant">{room}</p>
      </div>
      <div className="mt-6 border-t border-outline-variant pt-4">
        <TransitionLink
          to={ctaTo}
          state={{ note: `Masterclass inquiry: ${title} (${date})` }}
          testId={`${id}-cta`}
          className="inline-flex items-center gap-1.5 font-mono text-mono-sm uppercase text-primary hover:text-primary-hover"
        >
          <span>{ctaLabel}</span>
          <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </TransitionLink>
      </div>
    </article>
  )
}
