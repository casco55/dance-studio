import { useState } from 'react'
import { locationsContent } from '../content/locations'

export function useLocationSelector() {
  const [activeLocationId, setActiveLocationId] = useState<string>(locationsContent.locations[0].id)

  const activeLocation =
    locationsContent.locations.find((item) => item.id === activeLocationId) ??
    locationsContent.locations[0]

  return {
    activeLocationId,
    setActiveLocationId,
    activeLocation,
  }
}
