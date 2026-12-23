import { FiCheck } from 'react-icons/fi'
import { resolveTestId } from '../helpers/resolveTestId'
import type { ChecklistItemProps } from '../interfaces/ChecklistItemProps'

export function ChecklistItem({ text, testId }: ChecklistItemProps) {
  const id = resolveTestId(testId, 'check-item', text)

  return (
    <li id={id} data-testid={id} className="flex items-start gap-2.5 text-body-sm text-on-surface-variant">
      <FiCheck className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
      <span>{text}</span>
    </li>
  )
}
