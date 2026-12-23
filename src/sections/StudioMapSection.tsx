import type { StudioMapSectionProps } from '../interfaces/StudioMapSectionProps'
import { SectionFrame } from '../components/SectionFrame'
import { SectionHeader } from '../components/SectionHeader'
import { StudioSchematicMap } from '../components/StudioSchematicMap'

export function StudioMapSection({
  id,
  tone = 'container',
  eyebrow,
  title,
  titleAccent,
  description,
  locations,
  activeLocationId,
  onSelectLocation,
  directionsLabel,
  mapAriaLabel,
  regionLeftLabel,
  regionRightLabel,
  riverLabel,
  selectPinPrefix,
  testId,
}: StudioMapSectionProps) {
  return (
    <SectionFrame id={id} testId={testId ?? id} tone={tone}>
      {eyebrow && title ? (
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          titleAccent={titleAccent}
          description={description}
          testId={`${id}-header`}
        />
      ) : null}
      <StudioSchematicMap
        locations={locations}
        activeLocationId={activeLocationId}
        onSelectLocation={onSelectLocation}
        directionsLabel={directionsLabel}
        mapAriaLabel={mapAriaLabel}
        regionLeftLabel={regionLeftLabel}
        regionRightLabel={regionRightLabel}
        riverLabel={riverLabel}
        selectPinPrefix={selectPinPrefix}
        testId={`${id}-map`}
      />
    </SectionFrame>
  )
}
