import type { FaqSectionProps } from '../interfaces/FaqSectionProps'
import { FaqAccordion } from '../components/FaqAccordion'
import { SectionFrame } from '../components/SectionFrame'
import { SectionHeader } from '../components/SectionHeader'

export function FaqSection({
  id,
  eyebrow,
  title,
  titleAccent,
  items,
  tone = 'container',
  testId,
}: FaqSectionProps) {
  return (
    <SectionFrame id={id} testId={testId ?? id} tone={tone}>
      <div className="mx-auto max-w-4xl">
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          titleAccent={titleAccent}
          align="center"
          testId={`${id}-header`}
        />
        <FaqAccordion items={items} testId={`${id}-accordion`} />
      </div>
    </SectionFrame>
  )
}
