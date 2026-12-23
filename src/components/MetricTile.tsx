import { resolveTestId } from '../helpers/resolveTestId'
import type { MetricTileProps } from '../interfaces/MetricTileProps'

export function MetricTile({ value, label, testId }: MetricTileProps) {
  const id = resolveTestId(testId, 'metric', label)

  return (
    <div
      id={id}
      data-testid={id}
      className="rounded-lg border border-outline-variant bg-surface/90 p-5 backdrop-blur-xs"
    >
      <p className="font-display text-headline-md font-semibold text-primary leading-tight">
        {value}
      </p>
      <p className="mt-1 font-mono text-mono-sm uppercase text-on-surface-variant">{label}</p>
    </div>
  )
}
