export interface CarouselDotButtonProps {
  index: number
  active: boolean
  ariaPrefix: string
  onSelect: () => void
  testId?: string
}
