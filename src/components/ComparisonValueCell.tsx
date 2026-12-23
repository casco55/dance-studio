import { resolveTestId } from '../helpers/resolveTestId'
import type { ComparisonValueCellProps } from '../interfaces/ComparisonValueCellProps'

export function ComparisonValueCell({
  value,
  highlighted,
  testId,
}: ComparisonValueCellProps) {
  const id = resolveTestId(testId, 'compare-val', value)

  return (
    <td
      id={id}
      data-testid={id}
      className={`px-4 py-4 text-body-sm ${
        highlighted
          ? 'bg-primary-container/30 font-medium text-on-surface'
          : 'text-on-surface-variant'
      }`}
    >
      {value}
    </td>
  )
}
