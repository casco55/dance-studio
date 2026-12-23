import { FiArrowRight } from 'react-icons/fi'
import home from '../content/home.json'
import { FeaturedStyleCard } from '../components/FeaturedStyleCard'
import { SectionFrame } from '../components/SectionFrame'
import { SectionHeader } from '../components/SectionHeader'
import { TransitionLink } from '../components/TransitionLink'

const delayClasses = ['', 'delay-75', 'delay-150', 'delay-225']

export function HomeFeaturedStylesSection() {
  const { featuredStyles } = home

  return (
    <SectionFrame id="home-featured-styles" tone="background">
      <SectionHeader
        eyebrow={featuredStyles.eyebrow}
        title={featuredStyles.title}
        titleAccent={featuredStyles.titleAccent}
        description={featuredStyles.description}
        testId="home-styles-header"
        action={
          <TransitionLink
            to={featuredStyles.viewAllTo}
            testId="home-styles-view-all"
            className="inline-flex items-center gap-2 rounded-full border border-outline px-5 py-2.5 font-mono text-mono-sm uppercase text-on-surface transition-colors hover:border-primary hover:text-primary"
          >
            <span>{featuredStyles.viewAllLabel}</span>
            <FiArrowRight className="h-4 w-4" aria-hidden="true" />
          </TransitionLink>
        }
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featuredStyles.items.map((style, index) => (
          <FeaturedStyleCard
            key={style.title}
            {...style}
            ctaLabel={featuredStyles.cardCtaLabel}
            delayClass={delayClasses[index % delayClasses.length]}
          />
        ))}
      </div>
    </SectionFrame>
  )
}
