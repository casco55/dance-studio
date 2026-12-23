import { resolveTestId } from '../helpers/resolveTestId'
import type { BlogParagraphProps } from '../interfaces/BlogParagraphProps'

export function BlogParagraph({ text, testId }: BlogParagraphProps) {
  const id = resolveTestId(testId, 'blog-paragraph', text.slice(0, 24))
  return (
    <p id={id} data-testid={id} className="text-body-lg leading-relaxed text-on-surface-variant">
      {text}
    </p>
  )
}
