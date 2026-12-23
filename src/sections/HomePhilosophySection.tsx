import home from '../content/home.json'
import { PhilosophyPillarCard } from '../components/PhilosophyPillarCard'
import { SectionFrame } from '../components/SectionFrame'
import { SectionHeader } from '../components/SectionHeader'

const delayClasses = ['', 'delay-150', 'delay-300']

export function HomePhilosophySection() {
  const { philosophy } = home

  return (
    <SectionFrame id="home-philosophy" tone="container">
      <SectionHeader
        eyebrow={philosophy.eyebrow}
        title={philosophy.title}
        titleAccent={philosophy.titleAccent}
        description={philosophy.description}
        testId="home-philosophy-header"
      />
      <div className="reveal-line mb-10 h-px w-full bg-outline" aria-hidden="true" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {philosophy.pillars.map((pillar, index) => (
          <PhilosophyPillarCard
            key={pillar.title}
            {...pillar}
            delayClass={delayClasses[index % delayClasses.length]}
          />
        ))}
      </div>
    </SectionFrame>
  )
}
