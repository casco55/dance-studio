import { resolveTestId } from '../helpers/resolveTestId'
import type { ComparisonTableProps } from '../interfaces/ComparisonTableProps'
import { ComparisonHeaderCell } from './ComparisonHeaderCell'
import { ComparisonRowItem } from './ComparisonRowItem'

export function ComparisonTable({
  firstColumnLabel,
  columns,
  highlightedColumnIndex,
  rows,
  testId,
}: ComparisonTableProps) {
  const id = resolveTestId(testId, 'pricing', 'comparison-table')

  return (
    <div
      id={id}
      data-testid={id}
      className="reveal-on-scroll overflow-x-auto rounded-xl border border-outline-variant bg-surface"
    >
      <table className="w-full min-w-140 border-collapse">
        <thead>
          <tr className="bg-surface-container">
            <th
              scope="col"
              className="px-4 py-4 text-left font-mono text-mono-sm uppercase text-on-surface-variant"
            >
              {firstColumnLabel}
            </th>
            {columns.map((column, index) => (
              <ComparisonHeaderCell
                key={column}
                label={column}
                highlighted={index === highlightedColumnIndex}
                testId={`${id}-head-${index + 1}`}
              />
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <ComparisonRowItem
              key={row.label}
              label={row.label}
              values={row.values}
              highlightedColumnIndex={highlightedColumnIndex}
              testId={row.testId}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}
