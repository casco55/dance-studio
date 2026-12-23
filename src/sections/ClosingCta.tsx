import { FiArrowRight } from 'react-icons/fi'
import { resolveTestId } from '../helpers/resolveTestId'
import type { ClosingCtaProps } from '../interfaces/ClosingCtaProps'
import { TransitionLink } from '../components/TransitionLink'

export function ClosingCta({
  eyebrow,
  title,
  titleAccent,
  description,
  primaryLabel,
  primaryTo,
  secondaryLabel,
  secondaryTo,
  testId,
}: ClosingCtaProps) {
  const id = resolveTestId(testId, 'closing-cta', title)

  return (
    <section
      id={id}
      data-testid={id}
      className="bg-background py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="reveal-on-scroll elan-stage-mesh relative overflow-hidden rounded-xl border border-outline-variant bg-surface p-8 text-center md:p-14">
          <p className="font-mono text-mono-sm uppercase tracking-widest text-primary">
            {eyebrow}
          </p>
          <h2 className="mx-auto mt-3 max-w-3xl font-display text-headline-lg md:text-display-lg font-medium text-on-surface">
            {title} <span className="italic text-primary">{titleAccent}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-body-lg text-on-surface-variant">
            {description}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <TransitionLink
              to={primaryTo}
              testId={`${id}-primary`}
              className="elan-cta-stage inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-body-sm font-medium text-on-primary hover:bg-primary-hover"
            >
              <span>{primaryLabel}</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </TransitionLink>
            {secondaryLabel && secondaryTo ? (
              <TransitionLink
                to={secondaryTo}
                testId={`${id}-secondary`}
                className="inline-flex items-center rounded-full border border-outline px-6 py-3.5 text-body-sm font-medium text-on-surface transition-colors hover:border-primary hover:text-primary"
              >
                {secondaryLabel}
              </TransitionLink>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
