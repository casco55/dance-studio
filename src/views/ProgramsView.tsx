import { FiArrowRight } from 'react-icons/fi'
import { programsContent } from '../content/programs'
import { useProgramFilter } from '../hooks/useProgramFilter'
import { FilterPill } from '../components/FilterPill'
import { MiniScheduleItem } from '../components/MiniScheduleItem'
import { ProgramDetailCard } from '../components/ProgramDetailCard'
import { SectionFrame } from '../components/SectionFrame'
import { SectionHeader } from '../components/SectionHeader'
import { TransitionLink } from '../components/TransitionLink'
import { YouthTrackCard } from '../components/YouthTrackCard'
import { ClosingCta } from '../sections/ClosingCta'
import { PageHero } from '../sections/PageHero'

const delayClasses = ['', 'delay-75', 'delay-150']

export function ProgramsView() {
  const { activeCategory, setActiveCategory, filteredPrograms } = useProgramFilter()
  const { hero, filterSection, youthConservatory, miniSchedule, closingCta } = programsContent

  return (
    <>
      <PageHero {...hero} />

      <SectionFrame id="programs-catalog" tone="background">
        <SectionHeader
          eyebrow={filterSection.eyebrow}
          title={filterSection.title}
          titleAccent={filterSection.titleAccent}
          description={filterSection.description}
          testId="programs-filter-header"
        />

        <div
          id="programs-filter-bar"
          data-testid="programs-filter-bar"
          role="group"
          aria-label={filterSection.filterAriaLabel}
          className="mb-10 flex flex-wrap gap-2.5"
        >
          {filterSection.categories.map((category) => (
            <FilterPill
              key={category.id}
              label={category.label}
              active={activeCategory === category.id}
              onClick={() => setActiveCategory(category.id)}
              testId={category.testId}
            />
          ))}
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {filteredPrograms.map((program, index) => (
            <ProgramDetailCard
              key={program.id}
              {...program}
              footwearLabel={filterSection.footwearLabel}
              delayClass={delayClasses[index % delayClasses.length]}
            />
          ))}
        </div>
      </SectionFrame>

      <SectionFrame id="youth-conservatory" tone="container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="reveal-curtain overflow-hidden rounded-xl border border-outline-variant bg-surface">
              <img
                src={youthConservatory.image}
                alt={youthConservatory.imageAlt}
                loading="lazy"
                className="aspect-4/3 w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow={youthConservatory.eyebrow}
              title={youthConservatory.title}
              titleAccent={youthConservatory.titleAccent}
              description={youthConservatory.description}
              testId="youth-conservatory-header"
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {youthConservatory.tracks.map((track, index) => (
                <YouthTrackCard
                  key={track.title}
                  {...track}
                  delayClass={delayClasses[index % delayClasses.length]}
                />
              ))}
            </div>
            <div className="mt-7">
              <TransitionLink
                to={youthConservatory.ctaTo}
                state={{ preferredStyle: 'Youth Conservatory (Ages 6–17)' }}
                testId="youth-conservatory-cta"
                className="elan-cta-stage inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-body-sm font-medium text-on-primary hover:bg-primary-hover"
              >
                <span>{youthConservatory.ctaLabel}</span>
                <FiArrowRight className="h-4 w-4" aria-hidden="true" />
              </TransitionLink>
            </div>
          </div>
        </div>
      </SectionFrame>

      <SectionFrame id="programs-mini-schedule" tone="surface">
        <SectionHeader
          eyebrow={miniSchedule.eyebrow}
          title={miniSchedule.title}
          testId="programs-mini-schedule-header"
          action={
            <TransitionLink
              to={miniSchedule.ctaTo}
              testId="programs-mini-schedule-cta"
              className="inline-flex items-center gap-2 rounded-full border border-outline px-5 py-2.5 font-mono text-mono-sm uppercase text-on-surface transition-colors hover:border-primary hover:text-primary"
            >
              <span>{miniSchedule.ctaLabel}</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </TransitionLink>
          }
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {miniSchedule.items.map((item) => (
            <MiniScheduleItem key={item.testId} {...item} />
          ))}
        </div>
      </SectionFrame>

      <ClosingCta {...closingCta} />
    </>
  )
}
