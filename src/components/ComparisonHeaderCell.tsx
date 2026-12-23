import { resolveTestId } from '../helpers/resolveTestId'
import type { ComparisonHeaderCellProps } from '../interfaces/ComparisonHeaderCellProps'

export function ComparisonHeaderCell({
  label,
  highlighted,
  testId,
}: ComparisonHeaderCellProps) {
  const id = resolveTestId(testId, 'compare-col', label)

  return (
    <th
      scope="col"
      id={id}
      data-testid={id}
      className={`px-4 py-4 text-left font-mono text-mono-sm uppercase ${
        highlighted ? 'bg-primary-container/50 text-primary' : 'text-on-surface'
      }`}
    >
      {label}
    </th>
  )
}
