import ArticleMeta from './ArticleMeta'
import TagBadge from './TagBadge'

export default function ArticleHeader({ article }) {
  return (
    <header>
      <ul className="flex flex-wrap gap-2" aria-label="Tags">
        {article.tags.map((tag) => (
          <li key={tag.slug}>
            <TagBadge tag={tag} />
          </li>
        ))}
      </ul>
      <h1
        dir="auto"
        className="mt-6 font-serif text-3xl font-bold tracking-tight text-balance text-text md:text-4xl lg:text-5xl"
      >
        {article.title}
      </h1>
      <p dir="auto" className="mt-6 text-lg text-text-muted sm:text-xl">
        {article.excerpt}
      </p>
      <div className="mt-8">
        <ArticleMeta article={article} size="lg" />
      </div>
    </header>
  )
}
