import { resolveTestId } from '../helpers/resolveTestId'
import type { FormSelectFieldProps } from '../interfaces/FormSelectFieldProps'
import { SelectOptionItem } from './SelectOptionItem'

export function FormSelectField({
  id,
  label,
  value,
  options,
  onChange,
  testId,
}: FormSelectFieldProps) {
  const resolvedId = resolveTestId(testId, 'select', id)

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={resolvedId}
        className="font-mono text-mono-sm uppercase text-on-surface-variant"
      >
        {label}
      </label>
      <select
        id={resolvedId}
        data-testid={resolvedId}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-lg border border-outline-variant bg-surface px-3.5 py-2.5 text-body-sm text-on-surface transition-colors hover:border-secondary focus:border-primary"
      >
        {options.map((option) => (
          <SelectOptionItem key={option} value={option} label={option} />
        ))}
      </select>
    </div>
  )
}
