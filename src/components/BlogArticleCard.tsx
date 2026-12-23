import { FiArrowUpRight } from 'react-icons/fi'
import { resolveTestId } from '../helpers/resolveTestId'
import type { BlogArticleCardProps } from '../interfaces/BlogArticleCardProps'

export function BlogArticleCard({
  category,
  date,
  readTime,
  author,
  title,
  excerpt,
  image,
  imageAlt,
  featured = false,
  authorPrefix,
  readLabel,
  onOpen,
  delayClass = '',
  testId,
}: BlogArticleCardProps) {
  const id = resolveTestId(testId, 'blog-card', title)

  if (featured) {
    return (
      <article
        id={id}
        data-testid={id}
        className={`group reveal-on-scroll ${delayClass} elan-card-lift grid grid-cols-1 overflow-hidden rounded-xl border border-outline-variant bg-surface lg:grid-cols-12`}
      >
        <div className="aspect-16/10 overflow-hidden bg-surface-container lg:col-span-6 lg:aspect-auto">
          <img
            src={image}
            alt={imageAlt}
            className="elan-image-zoom h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-between p-7 md:p-10 lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-primary-container px-3 py-1 font-mono text-mono-sm uppercase text-on-primary-container">
                {category}
              </span>
              <span className="font-mono text-mono-sm text-on-surface-variant">
                {date} · {readTime}
              </span>
            </div>
            <h2 className="mt-5 font-display text-headline-lg md:text-display-lg font-medium text-on-surface">
              {title}
            </h2>
            <p className="mt-4 text-body-lg text-on-surface-variant">{excerpt}</p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-outline-variant pt-5">
            <span className="text-body-sm text-on-surface-variant">
              {authorPrefix} {author}
            </span>
            <button
              type="button"
              id={`${id}-read-btn`}
              data-testid={`${id}-read-btn`}
              onClick={onOpen}
              className="elan-cta-stage inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-body-sm font-medium text-on-primary hover:bg-primary-hover cursor-pointer"
            >
              <span>{readLabel}</span>
              <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article
      id={id}
      data-testid={id}
      className={`group reveal-on-scroll ${delayClass} elan-card-lift flex flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface`}
    >
      <div className="aspect-16/10 overflow-hidden bg-surface-container">
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          className="elan-image-zoom h-full w-full object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-mono-sm uppercase text-primary">{category}</span>
          <span className="font-mono text-mono-sm text-on-surface-variant">{readTime}</span>
        </div>
        <h3 className="mt-3 font-display text-headline-sm font-medium text-on-surface">{title}</h3>
        <p className="mt-2.5 flex-1 text-body-sm text-on-surface-variant">{excerpt}</p>
        <div className="mt-5 flex items-center justify-between border-t border-outline-variant pt-4">
          <span className="text-body-sm text-on-surface-variant">{date}</span>
          <button
            type="button"
            id={`${id}-read-btn`}
            data-testid={`${id}-read-btn`}
            onClick={onOpen}
            className="inline-flex items-center gap-1 font-mono text-mono-sm uppercase text-primary hover:text-primary-hover cursor-pointer"
          >
            <span>{readLabel}</span>
            <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}
