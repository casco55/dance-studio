import { FiArrowRight } from 'react-icons/fi'
import { resolveTestId } from '../helpers/resolveTestId'
import type { PricingTierCardProps } from '../interfaces/PricingTierCardProps'
import { ChecklistItem } from './ChecklistItem'
import { TransitionLink } from './TransitionLink'

export function PricingTierCard({
  name,
  tag,
  price,
  period,
  description,
  highlighted,
  features,
  ctaLabel,
  delayClass = '',
  testId,
}: PricingTierCardProps) {
  const id = resolveTestId(testId, 'pricing-tier', name)

  return (
    <article
      id={id}
      data-testid={id}
      className={`reveal-on-scroll ${delayClass} elan-card-lift flex flex-col rounded-xl border p-7 ${
        highlighted
          ? 'border-primary bg-surface ring-1 ring-primary/30'
          : 'border-outline-variant bg-surface'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={`rounded-full px-3 py-1 font-mono text-mono-sm uppercase ${
            highlighted
              ? 'bg-primary text-on-primary'
              : 'bg-surface-container text-on-surface-variant'
          }`}
        >
          {tag}
        </span>
      </div>

      <h3 className="mt-5 font-display text-headline-md font-medium text-on-surface">{name}</h3>
      <p className="mt-2 text-body-sm text-on-surface-variant">{description}</p>

      <div className="mt-6 flex items-baseline gap-2 border-y border-outline-variant py-5">
        <span className="font-display text-display-lg font-medium text-primary">{price}</span>
        <span className="font-mono text-mono-sm uppercase text-on-surface-variant">{period}</span>
      </div>

      <ul className="mt-6 flex flex-1 flex-col gap-3">
        {features.map((feature, index) => (
          <ChecklistItem key={feature} text={feature} testId={`${id}-feature-${index + 1}`} />
        ))}
      </ul>

      <div className="mt-8">
        <TransitionLink
          to="/contact"
          state={{ note: `Interested in ${name} (${price} ${period})` }}
          testId={`${id}-cta`}
          className={`elan-cta-stage inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-body-sm font-medium ${
            highlighted
              ? 'bg-primary text-on-primary hover:bg-primary-hover'
              : 'border border-outline bg-surface text-on-surface hover:border-primary hover:text-primary'
          }`}
        >
          <span>{ctaLabel}</span>
          <FiArrowRight className="h-4 w-4" aria-hidden="true" />
        </TransitionLink>
      </div>
    </article>
  )
}
