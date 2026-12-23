import { FiChevronRight } from 'react-icons/fi'
import site from '../content/site.json'
import { resolveTestId } from '../helpers/resolveTestId'
import type { PageHeroProps } from '../interfaces/PageHeroProps'
import { MetricTile } from '../components/MetricTile'
import { TransitionLink } from '../components/TransitionLink'

export function PageHero({
  breadcrumb,
  eyebrow,
  titlePrefix,
  titleAccent,
  description,
  metrics,
  testId,
}: PageHeroProps) {
  const id = resolveTestId(testId, 'page-hero', breadcrumb)

  return (
    <section
      id={id}
      data-testid={id}
      className="elan-stage-mesh border-b border-outline-variant bg-background py-14 md:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <nav aria-label={site.ui.breadcrumbAria} className="mb-6 flex items-center gap-2 font-mono text-mono-sm uppercase text-on-surface-variant">
          <TransitionLink
            to="/"
            testId={`${id}-breadcrumb-home`}
            className="transition-colors hover:text-primary"
          >
            {site.ui.breadcrumbHome}
          </TransitionLink>
          <FiChevronRight className="h-3.5 w-3.5 text-outline" aria-hidden="true" />
          <span aria-current="page" className="text-primary">
            {breadcrumb}
          </span>
        </nav>

        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-mono-sm uppercase tracking-widest text-secondary">
              {eyebrow}
            </p>
            <h1 className="mt-3 font-display text-display-lg md:text-display-xl font-medium text-on-background">
              {titlePrefix} <span className="italic text-primary">{titleAccent}</span>
            </h1>
            <p className="mt-5 max-w-2xl text-body-lg text-on-surface-variant">{description}</p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-5">
            {metrics.map((metric) => (
              <MetricTile key={metric.label} {...metric} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
