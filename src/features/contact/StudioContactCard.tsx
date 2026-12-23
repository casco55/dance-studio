import { FiMapPin, FiPhone } from 'react-icons/fi'
import { resolveTestId } from '../../helpers/resolveTestId'
import type { StudioContactCardProps } from '../../interfaces/StudioContactCardProps'

export function StudioContactCard({
  title,
  detail,
  meta,
  phone,
  testId,
}: StudioContactCardProps) {
  const id = resolveTestId(testId, 'contact-studio', title)

  return (
    <article
      id={id}
      data-testid={id}
      className="rounded-xl border border-outline-variant bg-surface p-6"
    >
      <h3 className="font-display text-headline-sm font-medium text-on-surface">{title}</h3>
      <p className="mt-2.5 flex items-start gap-2 text-body-sm text-on-surface">
        <FiMapPin className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
        <span>{detail}</span>
      </p>
      <p className="mt-1.5 text-body-sm text-on-surface-variant">{meta}</p>
      <p className="mt-2.5 flex items-center gap-2 text-body-sm text-on-surface">
        <FiPhone className="h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
        <span>{phone}</span>
      </p>
    </article>
  )
}
