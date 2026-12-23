import { resolveTestId } from '../helpers/resolveTestId'
import type { SectionHeaderProps } from '../interfaces/SectionHeaderProps'

export function SectionHeader({
  eyebrow,
  title,
  titleAccent,
  description,
  align = 'left',
  action,
  testId,
}: SectionHeaderProps) {
  const id = resolveTestId(testId, 'section-header', title)
  const centered = align === 'center'

  return (
    <div
      id={id}
      data-testid={id}
      className={`reveal-on-scroll mb-12 flex flex-col gap-5 ${
        centered ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'
      }`}
    >
      <div className={centered ? 'max-w-2xl' : 'max-w-2xl'}>
        <p className="font-mono text-mono-sm uppercase tracking-widest text-primary">
          {eyebrow}
        </p>
        <h2 className="mt-3 font-display text-headline-lg md:text-display-lg font-medium text-on-background">
          {title}{' '}
          {titleAccent ? (
            <span className="italic text-primary">{titleAccent}</span>
          ) : null}
        </h2>
        {description ? (
          <p className="mt-4 text-body-md md:text-body-lg text-on-surface-variant">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}
