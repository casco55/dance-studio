import { FiArrowRight, FiCalendar } from 'react-icons/fi'
import home from '../content/home.json'
import { HeroHighlightBadge } from '../components/HeroHighlightBadge'
import { TransitionLink } from '../components/TransitionLink'

export function HomeHeroSection() {
  const { hero } = home

  return (
    <section
      id="home-hero"
      data-testid="home-hero"
      className="elan-stage-mesh relative overflow-hidden bg-background py-14 md:py-20 lg:py-24"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="font-mono text-mono-sm uppercase tracking-widest text-primary">
            {hero.eyebrow}
          </p>
          <h1 className="mt-4 font-display text-display-lg sm:text-display-xl font-medium text-on-background">
            {hero.headlinePrefix}{' '}
            <span className="italic text-primary">{hero.headlineAccent}</span>
          </h1>
          <p className="mt-6 max-w-xl text-body-lg text-on-surface-variant">{hero.description}</p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <TransitionLink
              to={hero.primaryCta.to}
              testId={hero.primaryCta.testId}
              className="elan-cta-stage inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-body-sm font-medium text-on-primary hover:bg-primary-hover"
            >
              <span>{hero.primaryCta.label}</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </TransitionLink>

            <TransitionLink
              to={hero.secondaryCta.to}
              testId={hero.secondaryCta.testId}
              className="inline-flex items-center gap-2 rounded-full border border-outline bg-surface px-6 py-3.5 text-body-sm font-medium text-on-surface transition-colors hover:border-primary hover:text-primary"
            >
              <FiCalendar className="h-4 w-4 text-secondary" aria-hidden="true" />
              <span>{hero.secondaryCta.label}</span>
            </TransitionLink>
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {hero.highlights.map((item) => (
              <HeroHighlightBadge key={item.label} {...item} />
            ))}
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <div className="reveal-curtain overflow-hidden rounded-xl border border-outline-variant bg-surface-container shadow-lg">
            <img
              src={hero.image.src}
              alt={hero.image.alt}
              className="aspect-4/3 w-full object-cover"
            />
          </div>

          <div
            id={hero.spotlightCard.testId}
            data-testid={hero.spotlightCard.testId}
            className="mt-4 rounded-xl border border-outline-variant bg-surface/95 p-5 shadow-lg backdrop-blur-xs sm:absolute sm:bottom-5 sm:left-5 sm:mt-0 sm:max-w-xs"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-mono-sm uppercase text-primary">
                {hero.spotlightCard.eyebrow}
              </span>
              <span className="rounded-full bg-secondary-container px-2.5 py-0.5 font-mono text-mono-sm text-on-secondary-container">
                {hero.spotlightCard.spotsLabel}
              </span>
            </div>
            <p className="mt-2 font-display text-headline-sm font-medium text-on-surface">
              {hero.spotlightCard.title}
            </p>
            <p className="mt-1 text-body-sm text-on-surface-variant">{hero.spotlightCard.meta}</p>
            <p className="mt-1 font-mono text-mono-sm text-secondary">
              {hero.spotlightCard.instructorPrefix} {hero.spotlightCard.instructor}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
