import { FiArrowRight } from 'react-icons/fi'
import home from '../content/home.json'
import { FacultyPreviewCard } from '../components/FacultyPreviewCard'
import { SectionFrame } from '../components/SectionFrame'
import { SectionHeader } from '../components/SectionHeader'
import { TransitionLink } from '../components/TransitionLink'

const delayClasses = ['', 'delay-75', 'delay-150', 'delay-225']

export function HomeFacultySection() {
  const { featuredFaculty } = home

  return (
    <SectionFrame id="home-faculty" tone="background">
      <SectionHeader
        eyebrow={featuredFaculty.eyebrow}
        title={featuredFaculty.title}
        titleAccent={featuredFaculty.titleAccent}
        description={featuredFaculty.description}
        testId="home-faculty-header"
        action={
          <TransitionLink
            to={featuredFaculty.ctaTo}
            testId="home-faculty-cta"
            className="inline-flex items-center gap-2 rounded-full border border-outline px-5 py-2.5 font-mono text-mono-sm uppercase text-on-surface transition-colors hover:border-primary hover:text-primary"
          >
            <span>{featuredFaculty.ctaLabel}</span>
            <FiArrowRight className="h-4 w-4" aria-hidden="true" />
          </TransitionLink>
        }
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featuredFaculty.members.map((member, index) => (
          <FacultyPreviewCard
            key={member.name}
            {...member}
            delayClass={delayClasses[index % delayClasses.length]}
          />
        ))}
      </div>
    </SectionFrame>
  )
}
