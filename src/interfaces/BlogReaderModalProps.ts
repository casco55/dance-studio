import type { BlogPostData } from './BlogPostData'

export interface BlogReaderModalProps {
  post: BlogPostData | null
  authorPrefix: string
  closeLabel: string
  onClose: () => void
}
