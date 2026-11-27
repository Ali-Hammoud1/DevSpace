import ArticleMeta from './ArticleMeta'
import CoverPlaceholder from './CoverPlaceholder'
import TagBadge from './TagBadge'

// The lead story: a wide cover and a larger headline. Used once, at the top
// of the Home feed, so the page has a clear first thing to read.
export default function ArticleFeatured({ article }) {
  const href = `/articles/${article.slug}`

  return (
    <article>
      {article.cover && (
        <a
          href={href}
          tabIndex={-1}
          aria-hidden="true"
          className="block aspect-[2/1] overflow-hidden rounded-md border border-border"
        >
          <CoverPlaceholder variant={article.cover} />
        </a>
      )}
      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tags">
        {article.tags.map((tag) => (
          <li key={tag.slug}>
            <TagBadge tag={tag} />
          </li>
        ))}
      </ul>
      <h3
        dir="auto"
        className="mt-4 font-serif text-3xl font-bold tracking-tight text-balance text-text"
      >
        <a href={href} className="hover:text-primary">
          {article.title}
        </a>
      </h3>
      <p dir="auto" className="mt-3 text-lg text-text-muted">
        {article.excerpt}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <ArticleMeta article={article} />
        <span className="text-sm text-text-subtle">
          {article.readingTime} min read
        </span>
      </div>
    </article>
  )
}
