import { resolveTestId } from '../helpers/resolveTestId'
import { useFaqAccordion } from '../hooks/useFaqAccordion'
import type { FaqAccordionProps } from '../interfaces/FaqAccordionProps'
import { FaqAccordionItem } from './FaqAccordionItem'

export function FaqAccordion({ items, testId }: FaqAccordionProps) {
  const id = resolveTestId(testId, 'faq', 'accordion')
  const { openIndex, toggleIndex } = useFaqAccordion(0)

  return (
    <div id={id} data-testid={id} className="flex flex-col gap-3">
      {items.map((item, index) => (
        <FaqAccordionItem
          key={item.question}
          question={item.question}
          answer={item.answer}
          isOpen={openIndex === index}
          onToggle={() => toggleIndex(index)}
          testId={item.testId}
        />
      ))}
    </div>
  )
}
