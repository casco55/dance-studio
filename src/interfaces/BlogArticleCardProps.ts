export interface BlogArticleCardProps {
  id: string
  category: string
  date: string
  readTime: string
  author: string
  title: string
  excerpt: string
  image: string
  imageAlt: string
  featured?: boolean
  authorPrefix: string
  readLabel: string
  onOpen: () => void
  delayClass?: string
  testId?: string
}
