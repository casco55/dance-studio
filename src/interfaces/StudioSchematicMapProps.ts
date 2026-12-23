import type { StudioMapLocation } from './StudioMapLocation'

export interface StudioSchematicMapProps {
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
