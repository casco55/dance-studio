import type { SelectOptionItemProps } from '../interfaces/SelectOptionItemProps'

export function SelectOptionItem({ value, label }: SelectOptionItemProps) {
  return <option value={value}>{label}</option>
}
