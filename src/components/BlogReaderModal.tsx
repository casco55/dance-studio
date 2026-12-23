import { FiX } from 'react-icons/fi'
import type { BlogReaderModalProps } from '../interfaces/BlogReaderModalProps'
import { BlogParagraph } from './BlogParagraph'

export function BlogReaderModal({ post, authorPrefix, closeLabel, onClose }: BlogReaderModalProps) {
  if (!post) {
    return null
  }

  return (
    <div
      id="blog-reader-modal"
      data-testid="blog-reader-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-reader-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-inverse-surface/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-outline-variant bg-surface shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative aspect-16/9 overflow-hidden bg-surface-container">
          <img src={post.image} alt={post.imageAlt} className="h-full w-full object-cover" />
          <button
            type="button"
            id="blog-reader-close"
            data-testid="blog-reader-close"
            onClick={onClose}
            aria-label={closeLabel}
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-background/90 text-on-background backdrop-blur-xs transition-colors hover:bg-primary hover:text-on-primary cursor-pointer"
          >
            <FiX className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 md:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-primary-container px-3 py-1 font-mono text-mono-sm uppercase text-on-primary-container">
              {post.category}
            </span>
            <span className="font-mono text-mono-sm text-on-surface-variant">
              {post.date} · {post.readTime} · {authorPrefix} {post.author}
            </span>
          </div>

          <h2
            id="blog-reader-title"
            className="mt-4 font-display text-headline-lg md:text-display-lg font-medium text-on-surface"
          >
            {post.title}
          </h2>

          <div className="mt-6 flex flex-col gap-5">
            {post.body.map((paragraph, index) => (
              <BlogParagraph
                key={`${post.id}-p-${index}`}
                text={paragraph}
                testId={`blog-reader-p-${index + 1}`}
              />
            ))}
          </div>

          <div className="mt-8 border-t border-outline-variant pt-5">
            <button
              type="button"
              id="blog-reader-done"
              data-testid="blog-reader-done"
              onClick={onClose}
              className="rounded-full border border-outline-variant px-5 py-2.5 font-mono text-mono-sm uppercase text-on-surface transition-colors hover:border-primary hover:text-primary cursor-pointer"
            >
              {closeLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
