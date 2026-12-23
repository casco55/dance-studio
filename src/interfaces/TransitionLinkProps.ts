import type { ReactNode } from 'react'
import type { NavigationState } from './NavigationState'

export interface TransitionLinkProps {
  to: string
  children: ReactNode
  className?: string
  state?: NavigationState
  onClick?: () => void
  id?: string
  testId?: string
  ariaLabel?: string
  ariaCurrent?: 'page' | undefined
}
