export interface InstructorProfileCardProps {
  id: string
  name: string
  role: string
  discipline: string
  experience: string
  bio: string
  quote: string
  credits: readonly string[]
  image: string
  imageAlt: string
  expanded: boolean
  onToggleCredits: () => void
  creditsToggleOpen: string
  creditsToggleClose: string
  seeClassesLabel: string
  delayClass?: string
  testId?: string
}
