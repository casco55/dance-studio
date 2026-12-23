import { useState } from 'react'

export type BillingMode = 'monthly' | 'term'

export function usePricingToggle() {
  const [billingMode, setBillingMode] = useState<BillingMode>('monthly')

  return {
    billingMode,
    setBillingMode,
    isTerm: billingMode === 'term',
  }
}
