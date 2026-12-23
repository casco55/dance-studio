import { FiMail, FiMessageCircle } from 'react-icons/fi'
import { contactContent } from '../content/contact'
import { locationsContent } from '../content/locations'
import { useLocationSelector } from '../hooks/useLocationSelector'
import { SectionFrame } from '../components/SectionFrame'
import { SectionHeader } from '../components/SectionHeader'
import { StudioContactCard } from '../features/contact/StudioContactCard'
import { TrialClassForm } from '../features/contact/TrialClassForm'
import { FaqSection } from '../sections/FaqSection'
import { PageHero } from '../sections/PageHero'
import { StudioMapSection } from '../sections/StudioMapSection'

export function ContactView() {
  const { activeLocationId, setActiveLocationId } = useLocationSelector()
  const { hero, form, studioDetails, quickFaq } = contactContent
  const { locations, mapSection } = locationsContent

  return (
    <>
      <PageHero {...hero} />

      <SectionFrame id="contact-main" tone="background">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <TrialClassForm testId={form.testId} />
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <SectionHeader
              eyebrow={studioDetails.eyebrow}
              title={studioDetails.title}
              titleAccent={studioDetails.titleAccent}
              testId="contact-details-header"
            />

            <div className="flex flex-col gap-4">
              {studioDetails.cards.map((card) => (
                <StudioContactCard key={card.title} {...card} />
              ))}
            </div>

            <div className="flex flex-col gap-3 rounded-xl border border-outline-variant bg-surface-container p-6">
              <a
                id="contact-direct-email"
                data-testid="contact-direct-email"
                href={`mailto:${studioDetails.email}`}
                className="inline-flex items-center gap-2.5 text-body-sm font-medium text-on-surface transition-colors hover:text-primary"
              >
                <FiMail className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>{studioDetails.email}</span>
              </a>
              <a
                id="contact-whatsapp-cta"
                data-testid="contact-whatsapp-cta"
                href={studioDetails.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-body-sm font-medium text-primary transition-colors hover:text-primary-hover"
              >
                <FiMessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{studioDetails.whatsappLabel}</span>
              </a>
            </div>
          </div>
        </div>
      </SectionFrame>

      <StudioMapSection
        id="contact-map"
        tone="surface"
        locations={locations}
        activeLocationId={activeLocationId}
        onSelectLocation={setActiveLocationId}
        directionsLabel={mapSection.directionsLabel}
        mapAriaLabel={mapSection.mapAriaLabel}
        regionLeftLabel={mapSection.regionLeftLabel}
        regionRightLabel={mapSection.regionRightLabel}
        riverLabel={mapSection.riverLabel}
        selectPinPrefix={mapSection.selectPinPrefix}
        testId="contact-schematic-map"
      />

      <FaqSection
        id="contact-quick-faq"
        eyebrow={quickFaq.eyebrow}
        title={quickFaq.title}
        titleAccent={quickFaq.titleAccent}
        items={quickFaq.items}
        tone="container"
      />
    </>
  )
}
