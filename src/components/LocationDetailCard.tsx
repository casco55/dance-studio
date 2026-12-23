import { FiExternalLink, FiMapPin, FiPhone } from 'react-icons/fi'
import { resolveTestId } from '../helpers/resolveTestId'
import type { LocationDetailCardProps } from '../interfaces/LocationDetailCardProps'
import { LocationSpecItem } from './LocationSpecItem'
import { TransitionLink } from './TransitionLink'

export function LocationDetailCard({
  name,
  neighborhood,
  address,
  transit,
  hours,
  phone,
  image,
  imageAlt,
  summary,
  specs,
  directionsUrl,
  directionsLabel,
  bookTourLabel,
  highlightedBadge,
  highlightBadge,
  active,
  onSelect,
  testId,
}: LocationDetailCardProps) {
  const id = resolveTestId(testId, 'location', name)

  return (
    <article
      id={id}
      data-testid={id}
      className={`group overflow-hidden rounded-xl border bg-surface transition-all duration-300 ${
        active ? 'border-primary shadow-md' : 'border-outline-variant hover:border-secondary'
      }`}
    >
      <div className="relative aspect-16/10 overflow-hidden bg-surface-container">
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          className="elan-image-zoom h-full w-full object-cover"
        />
        <button
          type="button"
          id={`${id}-focus-btn`}
          data-testid={`${id}-focus-btn`}
          onClick={onSelect}
          className="absolute right-4 top-4 rounded-full bg-background/90 px-3.5 py-1.5 font-mono text-mono-sm uppercase text-on-background backdrop-blur-xs transition-colors hover:bg-primary hover:text-on-primary cursor-pointer"
        >
          {active ? highlightedBadge : highlightBadge}
        </button>
      </div>
      <div className="p-6 md:p-8">
        <p className="font-mono text-mono-sm uppercase text-primary">{neighborhood}</p>
        <h3 className="mt-2 font-display text-headline-lg font-medium text-on-surface">{name}</h3>
        <p className="mt-3 text-body-md text-on-surface-variant">{summary}</p>

        <div className="mt-5 flex flex-col gap-2 text-body-sm text-on-surface">
          <p className="flex items-start gap-2">
            <FiMapPin className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span>{address}</span>
          </p>
          <p className="text-on-surface-variant">{transit}</p>
          <p className="text-on-surface-variant">{hours}</p>
          <p className="flex items-center gap-2">
            <FiPhone className="h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
            <span>{phone}</span>
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {specs.map((spec) => (
            <LocationSpecItem key={spec.label} {...spec} />
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-outline-variant pt-5">
          <TransitionLink
            to="/contact"
            state={{ preferredStudio: `${name} (${address.split(',')[0]})`, note: `Studio tour request at ${name}` }}
            testId={`${id}-tour-cta`}
            className="elan-cta-stage inline-flex items-center rounded-full bg-primary px-5 py-2.5 text-body-sm font-medium text-on-primary hover:bg-primary-hover"
          >
            {bookTourLabel}
          </TransitionLink>
          <a
            id={`${id}-directions`}
            data-testid={`${id}-directions`}
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant px-4 py-2.5 text-body-sm font-medium text-on-surface transition-colors hover:border-secondary hover:text-primary"
          >
            <span>{directionsLabel}</span>
            <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  )
}
