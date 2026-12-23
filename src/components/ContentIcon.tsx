import { FiStar } from 'react-icons/fi'
import type { ContentIconProps } from '../interfaces/ContentIconProps'
import { contentIconRegistry } from './contentIconRegistry'

export function ContentIcon({ name, className }: ContentIconProps) {
  const Icon = contentIconRegistry[name] ?? FiStar
  return <Icon className={className} aria-hidden="true" />
}
