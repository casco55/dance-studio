import { FiSearch } from 'react-icons/fi'
import { blogContent } from '../content/blog'
import { useBlogFilter } from '../hooks/useBlogFilter'
import { BlogArticleCard } from '../components/BlogArticleCard'
import { BlogReaderModal } from '../components/BlogReaderModal'
import { FilterPill } from '../components/FilterPill'
import { SectionFrame } from '../components/SectionFrame'
import { ClosingCta } from '../sections/ClosingCta'
import { PageHero } from '../sections/PageHero'

const delayClasses = ['', 'delay-75', 'delay-150']

export function BlogView() {
  const {
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    filteredPosts,
    activePost,
    openPost,
    closePost,
    resetFilters,
  } = useBlogFilter()

  const { hero, controls, closingCta } = blogContent
  const featuredPost = filteredPosts.find((post) => post.featured) ?? null
  const remainingPosts = featuredPost
    ? filteredPosts.filter((post) => post.id !== featuredPost.id)
    : filteredPosts

  return (
    <>
      <PageHero {...hero} />

      <SectionFrame id="blog-journal" tone="background">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div
            id="blog-category-filters"
            data-testid="blog-category-filters"
            role="group"
            aria-label={controls.filterAriaLabel}
            className="flex flex-wrap gap-2"
          >
            {controls.categories.map((category) => (
              <FilterPill
                key={category}
                label={category}
                active={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                testId={`blog-filter-${category.toLowerCase()}`}
              />
            ))}
          </div>

          <div className="relative w-full md:max-w-xs">
            <FiSearch
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-on-surface-variant"
              aria-hidden="true"
            />
            <input
              id="blog-search-input"
              data-testid="blog-search-input"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={controls.searchPlaceholder}
              aria-label={controls.searchPlaceholder}
              className="w-full rounded-full border border-outline-variant bg-surface py-2.5 pl-10 pr-4 text-body-sm text-on-surface placeholder:text-on-surface-variant/70 hover:border-secondary focus:border-primary"
            />
          </div>
        </div>

        {filteredPosts.length > 0 ? (
          <div className="flex flex-col gap-8">
            {featuredPost ? (
              <BlogArticleCard
                {...featuredPost}
                featured
                authorPrefix={controls.authorPrefix}
                readLabel={controls.readArticleLabel}
                onOpen={() => openPost(featuredPost.id)}
              />
            ) : null}

            {remainingPosts.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {remainingPosts.map((post, index) => (
                  <BlogArticleCard
                    key={post.id}
                    {...post}
                    featured={false}
                    authorPrefix={controls.authorPrefix}
                    readLabel={controls.readArticleLabel}
                    onOpen={() => openPost(post.id)}
                    delayClass={delayClasses[index % delayClasses.length]}
                  />
                ))}
              </div>
            ) : null}
          </div>
        ) : (
          <div
            id="blog-empty-state"
            data-testid="blog-empty-state"
            className="rounded-xl border border-outline-variant bg-surface p-12 text-center"
          >
            <h2 className="font-display text-headline-md font-medium text-on-surface">
              {controls.emptyTitle}
            </h2>
            <p className="mt-2 text-body-md text-on-surface-variant">{controls.emptyDescription}</p>
            <button
              type="button"
              id="blog-reset-filters"
              data-testid="blog-reset-filters"
              onClick={resetFilters}
              className="elan-cta-stage mt-6 rounded-full bg-primary px-6 py-2.5 text-body-sm font-medium text-on-primary hover:bg-primary-hover cursor-pointer"
            >
              {controls.resetLabel}
            </button>
          </div>
        )}
      </SectionFrame>

      <BlogReaderModal
        post={activePost}
        authorPrefix={controls.authorPrefix}
        closeLabel={controls.closeReaderLabel}
        onClose={closePost}
      />

      <ClosingCta {...closingCta} />
    </>
  )
}
