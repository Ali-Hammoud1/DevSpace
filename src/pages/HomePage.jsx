import ArticleFeatured from '@/components/articles/ArticleFeatured'
import ArticleList from '@/components/articles/ArticleList'
import Pagination from '@/components/articles/Pagination'
import TagBadge from '@/components/articles/TagBadge'
import RootLayout from '@/components/layout/RootLayout'
import Button from '@/components/ui/Button'
import { articles, tags } from '@/data/mock'
import { toneClass } from '@/lib/tone'

export default function HomePage() {
  return (
    <RootLayout current="home">
      <section
        aria-labelledby="hero-heading"
        className="border-b border-border bg-surface"
      >
        <div className="container-page py-8 sm:py-12">
          <h1
            id="hero-heading"
            className="max-w-2xl font-serif text-4xl font-bold tracking-tight text-balance lg:text-5xl"
          >
            Practical writing for developers.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-text-muted">
            Articles on JavaScript, React, databases, and the craft of building
            software.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/register">Start writing</Button>
            <Button href="/explore" variant="outline">
              Browse articles
            </Button>
          </div>
        </div>
      </section>

      {/* Below lg the sidebar is gone; tags become a scrollable row. */}
      <nav aria-label="Trending tags" className="container-page pt-6 lg:hidden">
        <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6">
          {tags.map((tag) => (
            <li key={tag.slug} className="shrink-0">
              <a
                href={`/tags/${tag.slug}`}
                className={`inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium transition-[filter] hover:brightness-95 ${toneClass(tag.slug)}`}
              >
                <span aria-hidden="true" className="me-px opacity-60">
                  #
                </span>
                {tag.slug}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-page grid gap-16 py-8 lg:grid-cols-[minmax(0,720px)_320px] lg:justify-between lg:py-12">
        <section aria-labelledby="latest-heading">
          <div className="mb-8 flex items-baseline justify-between gap-4 border-b border-border pb-4">
            <h2 id="latest-heading" className="text-2xl font-semibold">
              Latest articles
            </h2>
            <p className="text-sm text-text-subtle">Newest first</p>
          </div>
          <div className="border-b border-border pb-8">
            <ArticleFeatured article={articles[0]} />
          </div>
          <div className="pt-8">
            <ArticleList
              articles={articles.slice(1, 6)}
              label="Latest articles"
            />
          </div>
          <Pagination current={1} pages={[1, 2, 3, '…', 8]} />
        </section>

        <aside
          aria-label="Sidebar"
          className="hidden flex-col gap-8 lg:sticky lg:top-24 lg:flex lg:self-start"
        >
          <section aria-labelledby="trending-heading">
            <h2 id="trending-heading" className="text-base font-semibold">
              Trending tags
            </h2>
            <ul className="mt-4 flex flex-col gap-1">
              {tags.slice(0, 6).map((tag) => (
                <li
                  key={tag.slug}
                  className="flex min-h-9 items-center justify-between"
                >
                  <TagBadge tag={tag} />
                  <span className="text-sm tabular-nums text-text-subtle">
                    {tag.count}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby="write-heading"
            className="rounded-md bg-surface p-6"
          >
            <h2 id="write-heading" className="text-base font-semibold">
              Write on DevSpace
            </h2>
            <p className="mt-2 text-text-muted">
              Publish in Markdown and keep drafts private until they are ready
              to share.
            </p>
            <a
              href="/register"
              className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-primary hover:text-primary-hover"
            >
              Create an account
            </a>
          </section>
        </aside>
      </div>
    </RootLayout>
  )
}
