export interface PricingTierCardProps {
  name: string
  tag: string
  price: string
  period: string
  description: string
  highlighted: boolean
  features: readonly string[]
  ctaLabel: string
  delayClass?: string
  testId?: string
}
