export interface BlogPostData {
  id: string
  category: string
  date: string
  readTime: string
  author: string
  title: string
  excerpt: string
  image: string
  imageAlt: string
  body: readonly string[]
}
