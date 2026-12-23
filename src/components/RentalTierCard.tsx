import { resolveTestId } from '../helpers/resolveTestId'
import type { RentalTierCardProps } from '../interfaces/RentalTierCardProps'
import { TransitionLink } from './TransitionLink'

export function RentalTierCard({
  title,
  rate,
  detail,
  ctaLabel,
  ctaTo,
  delayClass = '',
  testId,
}: RentalTierCardProps) {
  const id = resolveTestId(testId, 'rental-tier', title)

  return (
    <article
      id={id}
      data-testid={id}
      className={`reveal-on-scroll ${delayClass} elan-card-lift flex flex-col justify-between rounded-xl border border-outline-variant bg-surface p-6`}
    >
      <div>
        <p className="font-display text-headline-lg font-medium text-primary">{rate}</p>
        <h3 className="mt-2 font-display text-headline-sm font-medium text-on-surface">{title}</h3>
        <p className="mt-2.5 text-body-sm text-on-surface-variant">{detail}</p>
      </div>
      <div className="mt-6 border-t border-outline-variant pt-4">
        <TransitionLink
          to={ctaTo}
          state={{
            preferredStyle: 'Studio Rental Inquiry',
            note: `Interested in ${title} (${rate})`,
          }}
          testId={`${id}-cta`}
          className="font-mono text-mono-sm uppercase text-primary hover:text-primary-hover"
        >
          {ctaLabel} →
        </TransitionLink>
      </div>
    </article>
  )
}
