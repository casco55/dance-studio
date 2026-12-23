import { resolveTestId } from '../helpers/resolveTestId'
import type { PhilosophyPillarCardProps } from '../interfaces/PhilosophyPillarCardProps'
import { ContentIcon } from './ContentIcon'

export function PhilosophyPillarCard({
  number,
  title,
  description,
  icon,
  delayClass = '',
  testId,
}: PhilosophyPillarCardProps) {
  const id = resolveTestId(testId, 'pillar', title)

  return (
    <article
      id={id}
      data-testid={id}
      className={`reveal-on-scroll ${delayClass} elan-card-lift flex flex-col justify-between rounded-xl border border-outline-variant bg-surface p-7`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-mono-md text-secondary">{number}</span>
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary-container text-primary">
          <ContentIcon name={icon} className="h-4 w-4" />
        </span>
      </div>
      <div className="mt-8">
        <h3 className="font-display text-headline-md font-medium text-on-surface">{title}</h3>
        <p className="mt-3 text-body-md text-on-surface-variant">{description}</p>
      </div>
    </article>
  )
}
