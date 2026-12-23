import { locationsContent } from '../content/locations'
import { useLocationSelector } from '../hooks/useLocationSelector'
import { LocationDetailCard } from '../components/LocationDetailCard'
import { RentalTierCard } from '../components/RentalTierCard'
import { SectionFrame } from '../components/SectionFrame'
import { SectionHeader } from '../components/SectionHeader'
import { ClosingCta } from '../sections/ClosingCta'
import { PageHero } from '../sections/PageHero'
import { StudioMapSection } from '../sections/StudioMapSection'

const delayClasses = ['', 'delay-75', 'delay-150']

export function LocationsView() {
  const { activeLocationId, setActiveLocationId } = useLocationSelector()
  const { hero, locations, mapSection, rentals, closingCta } = locationsContent

  return (
    <>
      <PageHero {...hero} />

      <SectionFrame id="locations-grid" tone="background">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {locations.map((loc) => (
            <LocationDetailCard
              key={loc.id}
              {...loc}
              directionsLabel={mapSection.directionsLabel}
              bookTourLabel={mapSection.bookTourLabel}
              highlightedBadge={mapSection.highlightedBadge}
              highlightBadge={mapSection.highlightBadge}
              active={activeLocationId === loc.id}
              onSelect={() => setActiveLocationId(loc.id)}
            />
          ))}
        </div>
      </SectionFrame>

      <StudioMapSection
        id="locations-map-section"
        tone="container"
        eyebrow={mapSection.eyebrow}
        title={mapSection.title}
        titleAccent={mapSection.titleAccent}
        description={mapSection.description}
        locations={locations}
        activeLocationId={activeLocationId}
        onSelectLocation={setActiveLocationId}
        directionsLabel={mapSection.directionsLabel}
        mapAriaLabel={mapSection.mapAriaLabel}
        regionLeftLabel={mapSection.regionLeftLabel}
        regionRightLabel={mapSection.regionRightLabel}
        riverLabel={mapSection.riverLabel}
        selectPinPrefix={mapSection.selectPinPrefix}
        testId={mapSection.testId}
      />

      <SectionFrame id="studio-rentals" tone="surface">
        <SectionHeader
          eyebrow={rentals.eyebrow}
          title={rentals.title}
          titleAccent={rentals.titleAccent}
          description={rentals.description}
          testId="studio-rentals-header"
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {rentals.tiers.map((tier, index) => (
            <RentalTierCard
              key={tier.title}
              {...tier}
              ctaLabel={rentals.ctaLabel}
              ctaTo={rentals.ctaTo}
              delayClass={delayClasses[index % delayClasses.length]}
            />
          ))}
        </div>
      </SectionFrame>

      <ClosingCta {...closingCta} />
    </>
  )
}
