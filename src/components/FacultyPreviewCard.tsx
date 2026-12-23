import { resolveTestId } from '../helpers/resolveTestId'
import type { FacultyPreviewCardProps } from '../interfaces/FacultyPreviewCardProps'

export function FacultyPreviewCard({
  name,
  role,
  credits,
  image,
  imageAlt,
  delayClass = '',
  testId,
}: FacultyPreviewCardProps) {
  const id = resolveTestId(testId, 'faculty-preview', name)

  return (
    <article
      id={id}
      data-testid={id}
      className={`group reveal-on-scroll ${delayClass} elan-card-lift overflow-hidden rounded-xl border border-outline-variant bg-surface`}
    >
      <div className="aspect-3/4 overflow-hidden bg-surface-container">
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          className="elan-image-zoom h-full w-full object-cover object-top"
        />
      </div>
      <div className="p-5">
        <p className="font-mono text-mono-sm uppercase text-primary">{role}</p>
        <h3 className="mt-1.5 font-display text-headline-sm font-medium text-on-surface">
          {name}
        </h3>
        <p className="mt-2 text-body-sm text-on-surface-variant">{credits}</p>
      </div>
    </article>
  )
}
