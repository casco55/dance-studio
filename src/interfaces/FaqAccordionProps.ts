import type { FaqItemData } from './FaqItemData'

export interface FaqAccordionProps {
  items: readonly FaqItemData[]
  testId?: string
}
