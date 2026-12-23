import { resolveTestId } from '../helpers/resolveTestId'
import type { TestimonialSlideCardProps } from '../interfaces/TestimonialSlideCardProps'

const leapClassByDirection: Record<
  NonNullable<TestimonialSlideCardProps['entranceDirection']>,
  string
> = {
  next: 'elan-testimonial-leap-next',
  prev: 'elan-testimonial-leap-prev',
  none: '',
}

export function TestimonialSlideCard({
  quote,
  author,
  role,
  season,
  entranceDirection = 'none',
  testId,
}: TestimonialSlideCardProps) {
  const id = resolveTestId(testId, 'testimonial', author)
  const leapClass = leapClassByDirection[entranceDirection]

  return (
    <blockquote
      id={id}
      data-testid={id}
      className={`${leapClass} rounded-xl border border-outline-variant bg-surface p-8 md:p-12`}
    >
      <p className="font-display text-headline-md md:text-headline-lg italic leading-relaxed text-on-surface">
        “{quote}”
      </p>
      <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-outline-variant pt-5">
        <div>
          <p className="font-medium text-body-md text-on-surface">{author}</p>
          <p className="text-body-sm text-on-surface-variant">{role}</p>
        </div>
        <span className="rounded-full bg-secondary-container px-3.5 py-1 font-mono text-mono-sm uppercase text-on-secondary-container">
          {season}
        </span>
      </footer>
    </blockquote>
  )
}
