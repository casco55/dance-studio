import home from '../content/home.json'
import { MarqueeItem } from '../components/MarqueeItem'

export function DisciplineMarqueeSection() {
  const { marquee } = home

  return (
    <section
      id="discipline-marquee"
      data-testid="discipline-marquee"
      aria-label={marquee.ariaLabel}
      className="elan-marquee-shell overflow-hidden border-y border-outline-variant bg-surface-container py-4"
    >
      <div className="elan-marquee-track">
        {marquee.items.map((item) => (
          <MarqueeItem key={item.label} label={item.label} testId={item.testId} />
        ))}
        {marquee.items.map((item) => (
          <MarqueeItem
            key={`${item.label}-dup`}
            label={item.label}
            testId={item.testId}
            duplicate
          />
        ))}
      </div>
    </section>
  )
}
