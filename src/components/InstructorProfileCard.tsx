import { FiChevronDown } from 'react-icons/fi'
import { resolveTestId } from '../helpers/resolveTestId'
import type { InstructorProfileCardProps } from '../interfaces/InstructorProfileCardProps'
import { ChecklistItem } from './ChecklistItem'
import { TransitionLink } from './TransitionLink'

export function InstructorProfileCard({
  name,
  role,
  discipline,
  experience,
  bio,
  quote,
  credits,
  image,
  imageAlt,
  expanded,
  onToggleCredits,
  creditsToggleOpen,
  creditsToggleClose,
  seeClassesLabel,
  delayClass = '',
  testId,
}: InstructorProfileCardProps) {
  const id = resolveTestId(testId, 'instructor', name)

  return (
    <article
      id={id}
      data-testid={id}
      className={`group reveal-on-scroll ${delayClass} elan-card-lift grid grid-cols-1 overflow-hidden rounded-xl border border-outline-variant bg-surface md:grid-cols-12`}
    >
      <div className="aspect-3/4 overflow-hidden bg-surface-container md:col-span-5 md:aspect-auto">
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          className="elan-image-zoom h-full w-full object-cover object-top"
        />
      </div>
      <div className="flex flex-col justify-between p-6 md:col-span-7 md:p-8">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-primary-container px-3 py-1 font-mono text-mono-sm uppercase text-on-primary-container">
              {discipline}
            </span>
            <span className="font-mono text-mono-sm text-on-surface-variant">{experience}</span>
          </div>
          <h3 className="mt-4 font-display text-headline-lg font-medium text-on-surface">{name}</h3>
          <p className="mt-1 text-body-sm font-medium text-secondary">{role}</p>
          <p className="mt-4 text-body-md text-on-surface-variant">{bio}</p>
          <blockquote className="mt-5 border-l-2 border-secondary pl-4 font-display text-headline-sm italic text-on-surface">
            “{quote}”
          </blockquote>
        </div>

        <div className="mt-6 border-t border-outline-variant pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              id={`${id}-credits-toggle`}
              data-testid={`${id}-credits-toggle`}
              aria-expanded={expanded}
              onClick={onToggleCredits}
              className="inline-flex items-center gap-2 font-mono text-mono-sm uppercase text-primary transition-colors hover:text-primary-hover cursor-pointer"
            >
              <span>{expanded ? creditsToggleClose : creditsToggleOpen}</span>
              <FiChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${
                  expanded ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <TransitionLink
              to="/schedule"
              state={{ preferredStyle: discipline }}
              testId={`${id}-classes-link`}
              className="font-mono text-mono-sm uppercase text-on-surface-variant transition-colors hover:text-primary"
            >
              {seeClassesLabel}
            </TransitionLink>
          </div>

          <div className="accordion-panel" data-open={expanded ? 'true' : 'false'}>
            <div>
              <ul className="mt-4 flex flex-col gap-2 rounded-lg bg-surface-container p-4">
                {credits.map((credit, index) => (
                  <ChecklistItem key={credit} text={credit} testId={`${id}-credit-${index + 1}`} />
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
