import { instructorsContent } from '../content/instructors'
import { useInstructorFilter } from '../hooks/useInstructorFilter'
import { FilterPill } from '../components/FilterPill'
import { InstructorProfileCard } from '../components/InstructorProfileCard'
import { MasterclassCard } from '../components/MasterclassCard'
import { SectionFrame } from '../components/SectionFrame'
import { SectionHeader } from '../components/SectionHeader'
import { ClosingCta } from '../sections/ClosingCta'
import { PageHero } from '../sections/PageHero'

const delayClasses = ['', 'delay-75', 'delay-150']

export function InstructorsView() {
  const {
    activeDiscipline,
    setActiveDiscipline,
    filteredFaculty,
    expandedId,
    toggleCredits,
  } = useInstructorFilter()
  const { hero, filterSection, residencies, closingCta } = instructorsContent

  return (
    <>
      <PageHero {...hero} />

      <SectionFrame id="faculty-directory" tone="background">
        <SectionHeader
          eyebrow={filterSection.eyebrow}
          title={filterSection.title}
          titleAccent={filterSection.titleAccent}
          testId="faculty-directory-header"
        />

        <div
          id="faculty-filter-bar"
          data-testid="faculty-filter-bar"
          role="group"
          aria-label={filterSection.filterAriaLabel}
          className="mb-10 flex flex-wrap gap-2.5"
        >
          {filterSection.disciplines.map((item) => (
            <FilterPill
              key={item.id}
              label={item.label}
              active={activeDiscipline === item.id}
              onClick={() => setActiveDiscipline(item.id)}
              testId={item.testId}
            />
          ))}
        </div>

        <div className="flex flex-col gap-8">
          {filteredFaculty.map((member, index) => (
            <InstructorProfileCard
              key={member.id}
              {...member}
              expanded={expandedId === member.id}
              onToggleCredits={() => toggleCredits(member.id)}
              creditsToggleOpen={filterSection.creditsToggleOpen}
              creditsToggleClose={filterSection.creditsToggleClose}
              seeClassesLabel={filterSection.seeClassesLabel}
              delayClass={delayClasses[index % delayClasses.length]}
            />
          ))}
        </div>
      </SectionFrame>

      <SectionFrame id="guest-residencies" tone="container">
        <SectionHeader
          eyebrow={residencies.eyebrow}
          title={residencies.title}
          titleAccent={residencies.titleAccent}
          description={residencies.description}
          testId="guest-residencies-header"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {residencies.items.map((item, index) => (
            <MasterclassCard
              key={item.title}
              {...item}
              ctaLabel={residencies.ctaLabel}
              ctaTo={residencies.ctaTo}
              delayClass={delayClasses[index % delayClasses.length]}
            />
          ))}
        </div>
      </SectionFrame>

      <ClosingCta {...closingCta} />
    </>
  )
}
