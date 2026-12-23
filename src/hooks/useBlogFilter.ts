import { useCallback, useMemo, useState } from 'react'
import { blogContent } from '../content/blog'

export function useBlogFilter() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [activePostId, setActivePostId] = useState<string | null>(null)

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return blogContent.posts.filter((post) => {
      if (selectedCategory !== 'All' && post.category !== selectedCategory) {
        return false
      }
      if (!query) return true
      return (
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.author.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query)
      )
    })
  }, [searchQuery, selectedCategory])

  const activePost = useMemo(
    () => blogContent.posts.find((post) => post.id === activePostId) ?? null,
    [activePostId],
  )

  const resetFilters = useCallback(() => {
    setSelectedCategory('All')
    setSearchQuery('')
  }, [])

  return {
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    filteredPosts,
    activePost,
    openPost: setActivePostId,
    closePost: () => setActivePostId(null),
    resetFilters,
  }
}
