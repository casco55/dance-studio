import { FiArrowUpRight } from 'react-icons/fi'
import { resolveTestId } from '../helpers/resolveTestId'
import type { FeaturedStyleCardProps } from '../interfaces/FeaturedStyleCardProps'
import { TransitionLink } from './TransitionLink'

export function FeaturedStyleCard({
  title,
  level,
  duration,
  summary,
  image,
  imageAlt,
  styleKey,
  ctaLabel,
  delayClass = '',
  testId,
}: FeaturedStyleCardProps) {
  const id = resolveTestId(testId, 'featured-style', title)

  return (
    <article
      id={id}
      data-testid={id}
      className={`group reveal-on-scroll ${delayClass} elan-card-lift flex flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface`}
    >
      <div className="relative aspect-4/3 overflow-hidden bg-surface-container">
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          className="elan-image-zoom h-full w-full object-cover"
        />
        <span className="absolute left-3.5 top-3.5 rounded-full bg-background/90 px-3 py-1 font-mono text-mono-sm uppercase text-on-background backdrop-blur-xs">
          {duration}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-mono-sm uppercase text-secondary">{level}</p>
        <h3 className="mt-2 font-display text-headline-md font-medium text-on-surface">
          {title}
        </h3>
        <p className="mt-2.5 flex-1 text-body-sm text-on-surface-variant">{summary}</p>
        <div className="mt-5 pt-4 border-t border-outline-variant flex items-center justify-between">
          <TransitionLink
            to="/schedule"
            state={{ preferredStyle: styleKey }}
            testId={`${id}-schedule-link`}
            className="inline-flex items-center gap-1.5 font-mono text-mono-sm uppercase text-primary transition-colors hover:text-primary-hover"
          >
            <span>{ctaLabel}</span>
            <FiArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </TransitionLink>
        </div>
      </div>
    </article>
  )
}
