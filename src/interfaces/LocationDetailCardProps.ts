import type { LocationSpecItemProps } from './LocationSpecItemProps'

export interface LocationDetailCardProps {
  id: string
  name: string
  neighborhood: string
  address: string
  transit: string
  hours: string
  phone: string
  image: string
  imageAlt: string
  summary: string
  specs: readonly LocationSpecItemProps[]
  directionsUrl: string
  directionsLabel: string
  bookTourLabel: string
  highlightedBadge: string
  highlightBadge: string
  active: boolean
  onSelect: () => void
  testId?: string
}
