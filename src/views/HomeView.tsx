import home from '../content/home.json'
import { ClosingCta } from '../sections/ClosingCta'
import { DisciplineMarqueeSection } from '../sections/DisciplineMarqueeSection'
import { HomeFacultySection } from '../sections/HomeFacultySection'
import { HomeFeaturedStylesSection } from '../sections/HomeFeaturedStylesSection'
import { HomeHeroSection } from '../sections/HomeHeroSection'
import { HomePhilosophySection } from '../sections/HomePhilosophySection'
import { HomeSpacesSection } from '../sections/HomeSpacesSection'
import { StatsBarSection } from '../sections/StatsBarSection'
import { TestimonialsCarouselSection } from '../sections/TestimonialsCarouselSection'

export function HomeView() {
  return (
    <>
      <HomeHeroSection />
      <DisciplineMarqueeSection />
      <StatsBarSection />
      <HomeFeaturedStylesSection />
      <HomePhilosophySection />
      <HomeSpacesSection />
      <HomeFacultySection />
      <TestimonialsCarouselSection />
      <ClosingCta {...home.closingCta} />
    </>
  )
}
