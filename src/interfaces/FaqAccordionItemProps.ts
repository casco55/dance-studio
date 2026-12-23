export interface FaqAccordionItemProps {
  question: string
  answer: string
  isOpen: boolean
  onToggle: () => void
  testId?: string
}
