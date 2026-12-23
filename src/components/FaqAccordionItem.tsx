import { FiPlus } from 'react-icons/fi'
import { resolveTestId } from '../helpers/resolveTestId'
import type { FaqAccordionItemProps } from '../interfaces/FaqAccordionItemProps'

export function FaqAccordionItem({
  question,
  answer,
  isOpen,
  onToggle,
  testId,
}: FaqAccordionItemProps) {
  const id = resolveTestId(testId, 'faq', question)

  return (
    <div
      id={id}
      data-testid={id}
      className="rounded-xl border border-outline-variant bg-surface transition-colors hover:border-secondary"
    >
      <button
        type="button"
        id={`${id}-trigger`}
        data-testid={`${id}-trigger`}
        aria-expanded={isOpen}
        aria-controls={`${id}-panel`}
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
      >
        <span className="font-display text-headline-sm font-medium text-on-surface">
          {question}
        </span>
        <span
          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-outline-variant text-primary transition-transform duration-300 ${
            isOpen ? 'rotate-45 bg-primary-container border-primary' : ''
          }`}
          aria-hidden="true"
        >
          <FiPlus className="h-4 w-4" />
        </span>
      </button>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-trigger`}
        className="accordion-panel"
        data-open={isOpen ? 'true' : 'false'}
      >
        <div>
          <p className="px-6 pb-6 text-body-md text-on-surface-variant">{answer}</p>
        </div>
      </div>
    </div>
  )
}
