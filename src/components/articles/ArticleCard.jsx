import ArticleMeta from './ArticleMeta'
import CoverPlaceholder from './CoverPlaceholder'
import TagBadge from './TagBadge'

// Phone: cover on top (16:9). From `sm`: small cover on the side (4:3).
export default function ArticleCard({ article, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`
  const href = `/articles/${article.slug}`

  return (
    <article className="flex flex-col gap-4 sm:flex-row sm:gap-6">
      <div className="min-w-0 flex-1">
        <ArticleMeta article={article} />
        <Heading
          dir="auto"
          className="mt-3 font-serif text-xl font-semibold tracking-tight text-text sm:text-2xl"
        >
          <a href={href} className="hover:text-primary">
            {article.title}
          </a>
        </Heading>
        <p dir="auto" className="mt-2 line-clamp-2 text-text-muted">
          {article.excerpt}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
          <ul className="flex flex-wrap gap-2" aria-label="Tags">
            {article.tags.map((tag) => (
              <li key={tag.slug}>
                <TagBadge tag={tag} />
              </li>
            ))}
          </ul>
          <span className="text-sm text-text-subtle">
            {article.readingTime} min read
          </span>
        </div>
      </div>
      {article.cover && (
        <a
          href={href}
          tabIndex={-1}
          aria-hidden="true"
          className="order-first block aspect-video w-full overflow-hidden rounded-md border border-border sm:order-last sm:aspect-[4/3] sm:w-40 sm:shrink-0 sm:self-start"
        >
          <CoverPlaceholder variant={article.cover} />
        </a>
      )}
    </article>
  )
}
