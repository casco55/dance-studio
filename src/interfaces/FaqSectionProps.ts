import type { FaqItemData } from './FaqItemData'

export interface FaqSectionProps {
  id: string
  eyebrow: string
  title: string
  titleAccent: string
  items: readonly FaqItemData[]
  tone?: 'background' | 'surface' | 'container'
  testId?: string
}
