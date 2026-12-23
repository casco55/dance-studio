import { FiArrowRight } from 'react-icons/fi'
import home from '../content/home.json'
import { useRoomPreview } from '../hooks/useRoomPreview'
import { SectionFrame } from '../components/SectionFrame'
import { SectionHeader } from '../components/SectionHeader'
import { StudioRoomTab } from '../components/StudioRoomTab'
import { TransitionLink } from '../components/TransitionLink'

export function HomeSpacesSection() {
  const { spacesPreview } = home
  const { activeRoomId, setActiveRoomId, activeRoom } = useRoomPreview()

  return (
    <SectionFrame id="home-spaces" tone="surface">
      <SectionHeader
        eyebrow={spacesPreview.eyebrow}
        title={spacesPreview.title}
        titleAccent={spacesPreview.titleAccent}
        description={spacesPreview.description}
        testId="home-spaces-header"
        action={
          <TransitionLink
            to={spacesPreview.ctaTo}
            testId="home-spaces-cta"
            className="inline-flex items-center gap-2 rounded-full border border-outline px-5 py-2.5 font-mono text-mono-sm uppercase text-on-surface transition-colors hover:border-primary hover:text-primary"
          >
            <span>{spacesPreview.ctaLabel}</span>
            <FiArrowRight className="h-4 w-4" aria-hidden="true" />
          </TransitionLink>
        }
      />

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-3 lg:col-span-5">
          {spacesPreview.rooms.map((room) => (
            <StudioRoomTab
              key={room.id}
              name={room.name}
              location={room.location}
              dimensions={room.dimensions}
              active={room.id === activeRoomId}
              onSelect={() => setActiveRoomId(room.id)}
              testId={room.testId}
            />
          ))}
        </div>

        <div
          id="home-active-room-preview"
          data-testid="home-active-room-preview"
          className="overflow-hidden rounded-xl border border-outline-variant bg-background lg:col-span-7"
        >
          <div className="aspect-16/10 overflow-hidden bg-surface-container">
            <img
              key={activeRoom.id}
              src={activeRoom.image}
              alt={activeRoom.imageAlt}
              className="h-full w-full object-cover transition-opacity duration-300"
            />
          </div>
          <div className="p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-mono-sm uppercase text-primary">
                {activeRoom.location}
              </span>
              <span className="rounded-full bg-secondary-container px-3 py-1 font-mono text-mono-sm text-on-secondary-container">
                {activeRoom.capacity}
              </span>
            </div>
            <h3 className="mt-3 font-display text-headline-md font-medium text-on-background">
              {activeRoom.name}
            </h3>
            <p className="mt-2.5 text-body-md text-on-surface-variant">{activeRoom.description}</p>
            <p className="mt-4 border-t border-outline-variant pt-4 font-mono text-mono-sm uppercase text-secondary">
              {spacesPreview.flooringLabel} {activeRoom.floor}
            </p>
          </div>
        </div>
      </div>
    </SectionFrame>
  )
}
