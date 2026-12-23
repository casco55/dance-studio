import { resolveTestId } from '../helpers/resolveTestId'
import { useCountUp } from '../hooks/useCountUp'
import type { StatCounterCardProps } from '../interfaces/StatCounterCardProps'

export function StatCounterCard({
  value,
  suffix,
  label,
  detail,
  delayClass = '',
  testId,
}: StatCounterCardProps) {
  const id = resolveTestId(testId, 'stat', label)
  const { ref, value: animatedValue } = useCountUp(value)

  return (
    <div
      ref={ref}
      id={id}
      data-testid={id}
      className={`reveal-on-scroll ${delayClass} flex flex-col gap-1 border-outline-variant py-3 md:border-r md:px-6 md:last:border-r-0 md:first:pl-0`}
    >
      <p className="font-display text-display-lg font-medium text-primary">
        {animatedValue}
        {suffix}
      </p>
      <p className="font-mono text-mono-sm uppercase text-on-background">{label}</p>
      <p className="text-body-sm text-on-surface-variant">{detail}</p>
    </div>
  )
}
