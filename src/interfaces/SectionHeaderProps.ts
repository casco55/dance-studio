import type { ReactNode } from 'react'

export interface SectionHeaderProps {
  eyebrow: string
  title: string
  titleAccent?: string
  description?: string
  align?: 'left' | 'center'
  action?: ReactNode
  testId?: string
}
