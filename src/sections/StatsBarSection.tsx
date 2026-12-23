import home from '../content/home.json'
import { StatCounterCard } from '../components/StatCounterCard'

const delayClasses = ['', 'delay-75', 'delay-150', 'delay-225']

export function StatsBarSection() {
  const { stats } = home

  return (
    <section
      id={stats.testId}
      data-testid={stats.testId}
      className="border-b border-outline-variant bg-surface py-12"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 px-5 sm:grid-cols-2 sm:px-8 md:grid-cols-4">
        {stats.items.map((item, index) => (
          <StatCounterCard
            key={item.label}
            {...item}
            delayClass={delayClasses[index % delayClasses.length]}
          />
        ))}
      </div>
    </section>
  )
}
