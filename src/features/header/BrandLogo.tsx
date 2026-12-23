import { resolveTestId } from '../../helpers/resolveTestId'
import type { BrandLogoProps } from '../../interfaces/BrandLogoProps'
import { TransitionLink } from '../../components/TransitionLink'

export function BrandLogo({
  name,
  subtitle,
  ariaLabel,
  testId,
  onClick,
}: BrandLogoProps) {
  const id = resolveTestId(testId, 'brand', name)

  return (
    <TransitionLink
      to="/"
      id={id}
      testId={id}
      ariaLabel={ariaLabel}
      onClick={onClick}
      className="group inline-flex items-center gap-3"
    >
      <span
        aria-hidden="true"
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-secondary/60 bg-inverse-surface font-display text-headline-sm font-semibold text-inverse-on-surface transition-transform duration-300 group-hover:scale-105"
      >
        É
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-headline-sm font-semibold tracking-wider text-on-background">
          {name}
        </span>
        <span className="mt-0.5 font-mono text-mono-sm uppercase tracking-widest text-on-surface-variant">
          {subtitle}
        </span>
      </span>
    </TransitionLink>
  )
}
