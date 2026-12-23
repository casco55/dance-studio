import type { MetricTileProps } from './MetricTileProps'

export interface PageHeroProps {
  breadcrumb: string
  eyebrow: string
  titlePrefix: string
  titleAccent: string
  description: string
  metrics: readonly MetricTileProps[]
  testId?: string
}
