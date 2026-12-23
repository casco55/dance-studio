import { resolveTestId } from '../helpers/resolveTestId'
import type { ComparisonRowItemProps } from '../interfaces/ComparisonRowItemProps'
import { ComparisonValueCell } from './ComparisonValueCell'

export function ComparisonRowItem({
  label,
  values,
  highlightedColumnIndex,
  testId,
}: ComparisonRowItemProps) {
  const id = resolveTestId(testId, 'compare-row', label)

  return (
    <tr id={id} data-testid={id} className="border-t border-outline-variant">
      <th scope="row" className="px-4 py-4 text-left text-body-sm font-medium text-on-surface">
        {label}
      </th>
      {values.map((value, colIndex) => (
        <ComparisonValueCell
          key={`${label}-${colIndex}`}
          value={value}
          highlighted={colIndex === highlightedColumnIndex}
          testId={`${id}-col-${colIndex + 1}`}
        />
      ))}
    </tr>
  )
}
