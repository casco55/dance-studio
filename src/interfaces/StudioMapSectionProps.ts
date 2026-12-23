import type { StudioMapLocation } from './StudioMapLocation'

export interface StudioMapSectionProps {
  id: string
  tone?: 'background' | 'surface' | 'container'
  eyebrow?: string
  title?: string
  titleAccent?: string
  description?: string
  locations: readonly StudioMapLocation[]
  activeLocationId: string
  onSelectLocation: (id: string) => void
  directionsLabel: string
  mapAriaLabel: string
  regionLeftLabel: string
  regionRightLabel: string
  riverLabel: string
  selectPinPrefix: string
  testId?: string
}
