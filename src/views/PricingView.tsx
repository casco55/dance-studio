import { pricingContent } from '../content/pricing'
import { usePricingToggle } from '../hooks/usePricingToggle'
import { ComparisonTable } from '../components/ComparisonTable'
import { PricingTierCard } from '../components/PricingTierCard'
import { SectionFrame } from '../components/SectionFrame'
import { SectionHeader } from '../components/SectionHeader'
import { ClosingCta } from '../sections/ClosingCta'
import { FaqSection } from '../sections/FaqSection'
import { PageHero } from '../sections/PageHero'

const delayClasses = ['', 'delay-75', 'delay-150', 'delay-225']

export function PricingView() {
  const { billingMode, setBillingMode, isTerm } = usePricingToggle()
  const { hero, billingToggle, plans, comparison, faq, closingCta } = pricingContent

  return (
    <>
      <PageHero {...hero} />

      <SectionFrame id="pricing-plans" tone="background">
        <div className="mb-12 flex flex-col items-center gap-4 text-center">
          <p className="font-mono text-mono-sm uppercase tracking-widest text-primary">
            {billingToggle.eyebrow}
          </p>
          <div
            id={billingToggle.testId}
            data-testid={billingToggle.testId}
            role="group"
            aria-label={billingToggle.ariaLabel}
            className="inline-flex rounded-full border border-outline-variant bg-surface p-1.5"
          >
            <button
              type="button"
              id="billing-monthly"
              data-testid="billing-monthly"
              aria-pressed={billingMode === 'monthly'}
              onClick={() => setBillingMode('monthly')}
              className={`rounded-full px-5 py-2 font-mono text-mono-sm uppercase transition-all cursor-pointer ${
                billingMode === 'monthly'
                  ? 'bg-primary text-on-primary shadow-xs'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {billingToggle.monthlyLabel}
            </button>
            <button
              type="button"
              id="billing-term"
              data-testid="billing-term"
              aria-pressed={billingMode === 'term'}
              onClick={() => setBillingMode('term')}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 font-mono text-mono-sm uppercase transition-all cursor-pointer ${
                billingMode === 'term'
                  ? 'bg-primary text-on-primary shadow-xs'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span>{billingToggle.termLabel}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan, index) => (
            <PricingTierCard
              key={plan.id}
              name={plan.name}
              tag={plan.tag}
              price={isTerm ? plan.termPrice : plan.monthlyPrice}
              period={isTerm ? plan.termPeriod : plan.monthlyPeriod}
              description={plan.description}
              highlighted={plan.highlighted}
              features={plan.features}
              ctaLabel={plan.ctaLabel}
              delayClass={delayClasses[index % delayClasses.length]}
              testId={plan.testId}
            />
          ))}
        </div>
      </SectionFrame>

      <SectionFrame id="pricing-comparison" tone="surface">
        <SectionHeader
          eyebrow={comparison.eyebrow}
          title={comparison.title}
          titleAccent={comparison.titleAccent}
          testId="pricing-comparison-header"
        />
        <ComparisonTable
          firstColumnLabel={comparison.firstColumnLabel}
          columns={comparison.columns}
          highlightedColumnIndex={comparison.highlightedColumnIndex}
          rows={comparison.rows}
          testId="pricing-comparison-table"
        />
      </SectionFrame>

      <FaqSection
        id="pricing-faq"
        eyebrow={faq.eyebrow}
        title={faq.title}
        titleAccent={faq.titleAccent}
        items={faq.items}
        tone="container"
      />

      <ClosingCta {...closingCta} />
    </>
  )
}
