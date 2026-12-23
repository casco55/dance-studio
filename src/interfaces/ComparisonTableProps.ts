import type { ComparisonTableRowData } from './ComparisonTableRowData'

export interface ComparisonTableProps {
  firstColumnLabel: string
  columns: readonly string[]
  highlightedColumnIndex: number
  rows: readonly ComparisonTableRowData[]
  testId?: string
}
