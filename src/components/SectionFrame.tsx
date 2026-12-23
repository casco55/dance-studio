import type { SectionFrameProps } from '../interfaces/SectionFrameProps'

const toneClasses: Record<NonNullable<SectionFrameProps['tone']>, string> = {
  background: 'bg-background',
  surface: 'bg-surface',
  container: 'bg-surface-container',
}

export function SectionFrame({
  id,
  testId,
  tone = 'background',
  className = '',
  children,
}: SectionFrameProps) {
  return (
    <section
      id={id}
      data-testid={testId ?? id}
      className={`py-16 md:py-24 ${toneClasses[tone]} ${className}`}
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">{children}</div>
    </section>
  )
}
