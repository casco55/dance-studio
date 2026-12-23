import type { ReactNode } from 'react'

export interface SectionFrameProps {
  id: string
  testId?: string
  tone?: 'background' | 'surface' | 'container'
  className?: string
  children: ReactNode
}
