import ArticleList from '@/components/articles/ArticleList'
import Pagination from '@/components/articles/Pagination'
import TagBadge from '@/components/articles/TagBadge'
import RootLayout from '@/components/layout/RootLayout'
import { articlesByTag, tags } from '@/data/mock'
import { toneClass } from '@/lib/tone'

const tag = tags.find((t) => t.slug === 'react')
const related = tags.filter((t) =>
  ['javascript', 'typescript', 'testing'].includes(t.slug),
)

export default function TagPage() {
  return (
    <RootLayout current="explore">
      <section
        aria-labelledby="tag-heading"
        className="border-b border-border bg-surface"
      >
        <div className="container-page py-12">
          <nav aria-label="Breadcrumb" className="text-sm text-text-subtle">
            <ol className="flex items-center gap-2">
              <li>
                <a href="/explore" className="hover:text-text">
                  Explore
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">Tags</li>
            </ol>
          </nav>
          <h1
            id="tag-heading"
            className="mt-6 flex items-center gap-4 text-4xl font-bold tracking-tight"
          >
            <span
              aria-hidden="true"
              className={`inline-flex size-12 items-center justify-center rounded-md font-mono text-2xl font-medium ${toneClass(tag.slug)}`}
            >
              #
            </span>
            {tag.name}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-text-muted">
            {tag.description}
          </p>
          <p className="mt-4 text-sm text-text-subtle">{tag.count} articles</p>
        </div>
      </section>

      <div className="container-page grid gap-16 pt-12 lg:grid-cols-[minmax(0,720px)_320px] lg:justify-between">
        <section aria-labelledby="tag-articles-heading">
          <h2 id="tag-articles-heading" className="sr-only">
            Articles tagged {tag.name}
          </h2>
          <ArticleList
            articles={articlesByTag(tag.slug)}
            label={`Articles tagged ${tag.name}`}
          />
          <Pagination current={1} pages={[1, 2, 3]} />
        </section>

        <aside
          aria-label="Related"
          className="lg:sticky lg:top-24 lg:self-start"
        >
          <h2 className="text-sm font-semibold">Related tags</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {related.map((t) => (
              <li key={t.slug}>
                <TagBadge tag={t} />
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </RootLayout>
  )
}
