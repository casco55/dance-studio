import { resolveTestId } from '../helpers/resolveTestId'
import type { CarouselDotButtonProps } from '../interfaces/CarouselDotButtonProps'

export function CarouselDotButton({
  index,
  active,
  ariaPrefix,
  onSelect,
  testId,
}: CarouselDotButtonProps) {
  const id = resolveTestId(testId, 'carousel-dot', String(index + 1))

  return (
    <button
      type="button"
      id={id}
      data-testid={id}
      aria-label={`${ariaPrefix} ${index + 1}`}
      aria-current={active ? 'true' : undefined}
      onClick={onSelect}
      className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
        active ? 'w-8 bg-primary' : 'w-2.5 bg-outline hover:bg-secondary'
      }`}
    />
  )
}
