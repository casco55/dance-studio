import type { KeyboardEvent } from 'react'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import home from '../content/home.json'
import { useCarousel } from '../hooks/useCarousel'
import { CarouselDotButton } from '../components/CarouselDotButton'
import { SectionFrame } from '../components/SectionFrame'
import { SectionHeader } from '../components/SectionHeader'
import { TestimonialSlideCard } from '../components/TestimonialSlideCard'

export function TestimonialsCarouselSection() {
  const { testimonials } = home
  const { activeIndex, direction, hasNavigated, goNext, goPrev, goTo } = useCarousel(
    testimonials.items.length,
  )
  const activeTestimonial = testimonials.items[activeIndex]

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      goNext()
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goPrev()
    }
  }

  return (
    <SectionFrame id="home-testimonials" tone="container">
      <SectionHeader
        eyebrow={testimonials.eyebrow}
        title={testimonials.title}
        titleAccent={testimonials.titleAccent}
        description={testimonials.description}
        testId="home-testimonials-header"
        action={
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              id="testimonials-prev"
              data-testid="testimonials-prev"
              aria-label={testimonials.prevLabel}
              onClick={goPrev}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-outline bg-surface text-on-surface transition-colors hover:border-primary hover:text-primary cursor-pointer"
            >
              <FiArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              id="testimonials-next"
              data-testid="testimonials-next"
              aria-label={testimonials.nextLabel}
              onClick={goNext}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-outline bg-surface text-on-surface transition-colors hover:border-primary hover:text-primary cursor-pointer"
            >
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        }
      />

      <div
        className="reveal-on-scroll overflow-x-clip -mt-8 pt-8"
        onKeyDown={handleKeyDown}
      >
        {/* Landing stage container where each testimonial drops in softly from a leap */}
        <div
          id="testimonials-stage"
          data-testid="testimonials-stage"
          aria-live="polite"
          className="rounded-2xl border border-outline-variant bg-background/60 p-2 sm:p-2.5"
        >
          <TestimonialSlideCard
            key={`${activeIndex}-${direction}`}
            {...activeTestimonial}
            entranceDirection={hasNavigated ? direction : 'none'}
          />
        </div>

        <div
          aria-label={testimonials.slidesAriaLabel}
          className="mt-6 flex items-center justify-center gap-2"
        >
          {testimonials.items.map((item, index) => (
            <CarouselDotButton
              key={item.author}
              index={index}
              active={index === activeIndex}
              ariaPrefix={testimonials.dotAriaPrefix}
              onSelect={() => goTo(index)}
            />
          ))}
        </div>
      </div>
    </SectionFrame>
  )
}
