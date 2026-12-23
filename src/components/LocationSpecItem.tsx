import { resolveTestId } from '../helpers/resolveTestId'
import type { LocationSpecItemProps } from '../interfaces/LocationSpecItemProps'

export function LocationSpecItem({ label, value, testId }: LocationSpecItemProps) {
  const id = resolveTestId(testId, 'location-spec', label)

  return (
    <div id={id} data-testid={id} className="rounded-lg bg-surface-container p-4">
      <p className="font-mono text-mono-sm uppercase text-secondary">{label}</p>
      <p className="mt-1 text-body-sm text-on-surface">{value}</p>
    </div>
  )
}
