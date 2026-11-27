import ArticleList from '@/components/articles/ArticleList'
import Pagination from '@/components/articles/Pagination'
import RootLayout from '@/components/layout/RootLayout'
import Button from '@/components/ui/Button'
import Chip from '@/components/ui/Chip'
import { FilterIcon, SearchIcon } from '@/components/ui/Icons'
import Input from '@/components/ui/Input'
import Sheet from '@/components/ui/Sheet'
import { articles, tags } from '@/data/mock'
import cx from '@/lib/cx'
import { dotClass } from '@/lib/tone'

const active = ['react', 'javascript']
const results = articles.filter((a) =>
  a.tags.some((t) => active.includes(t.slug)),
)

export default function ExplorePage() {
  return (
    <RootLayout current="explore">
      <div className="container-page grid gap-x-16 pt-8 sm:pt-12 lg:grid-cols-[240px_minmax(0,720px)] lg:justify-center">
        <header className="lg:col-start-2">
          <h1 className="text-3xl font-bold tracking-tight">Explore</h1>
          <p className="mt-2 text-text-muted">
            Search every published article, or narrow things down by tag.
          </p>

          <div role="search" className="mt-6 flex gap-3">
            <div className="relative flex-1">
              <label htmlFor="search" className="sr-only">
                Search articles
              </label>
              <span className="pointer-events-none absolute inset-y-0 start-4 flex items-center text-text-subtle">
                <SearchIcon />
              </span>
              <Input
                id="search"
                type="search"
                placeholder="Search articles"
                className="min-h-12 ps-12"
              />
            </div>
            <Button size="lg">Search</Button>
          </div>

          <Button
            variant="outline"
            popoverTarget="filters-sheet"
            className="mt-4 lg:hidden"
          >
            <FilterIcon size={18} />
            Filters
            <span className="text-text-subtle">{active.length}</span>
          </Button>
        </header>

        {/* lg and up: a filter rail. Below lg: the same tags in a sheet. */}
        <aside
          aria-labelledby="filter-heading"
          className="hidden lg:sticky lg:top-24 lg:col-start-1 lg:row-start-2 lg:mt-8 lg:block lg:self-start"
        >
          <div className="flex items-center justify-between">
            <h2 id="filter-heading" className="text-sm font-semibold">
              Tags
            </h2>
            <button
              type="button"
              className="inline-flex min-h-9 items-center text-sm font-medium text-primary hover:text-primary-hover"
            >
              Clear all
            </button>
          </div>
          <ul className="mt-2 flex flex-col gap-1">
            {tags.map((tag) => {
              const on = active.includes(tag.slug)
              return (
                <li key={tag.slug}>
                  <button
                    type="button"
                    aria-pressed={on}
                    className={cx(
                      'flex min-h-9 w-full items-center justify-between gap-3 rounded-md px-3 text-sm transition-colors',
                      on
                        ? 'bg-primary-soft font-medium text-primary'
                        : 'text-text-muted hover:bg-surface hover:text-text',
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`size-2 rounded-full bg-current ${dotClass(tag.slug)}`}
                      />
                      {tag.name}
                    </span>
                    <span className="tabular-nums text-text-subtle">
                      {tag.count}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </aside>

        <Sheet id="filters-sheet" title="Filter by tag">
          <ul className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li key={tag.slug}>
                <Chip label={tag.name} pressed={active.includes(tag.slug)} />
              </li>
            ))}
          </ul>
          <div className="mt-8 flex items-center justify-between gap-3">
            <Button variant="ghost">Clear all</Button>
            <Button popoverTarget="filters-sheet" popoverTargetAction="hide">
              Show 24 articles
            </Button>
          </div>
        </Sheet>

        <section
          aria-labelledby="results-heading"
          className="mt-8 pb-12 lg:col-start-2 lg:row-start-2"
        >
          <h2 id="results-heading" className="sr-only">
            Results
          </h2>

          <div className="flex flex-wrap items-center gap-2 border-b border-border pb-4">
            <p className="me-2 text-sm text-text-muted">Active filters</p>
            <Chip label="React" removable />
            <Chip label="JavaScript" removable />
            <button
              type="button"
              className="inline-flex min-h-11 items-center px-2 text-sm font-medium text-primary hover:text-primary-hover sm:min-h-9 lg:hidden"
            >
              Clear all
            </button>
          </div>

          <div className="flex items-baseline justify-between gap-4 py-6 text-sm">
            <p className="font-medium text-text">24 articles</p>
            <p className="text-text-subtle">Sorted by newest</p>
          </div>

          <ArticleList articles={results} headingLevel={3} label="Results" />
          <Pagination current={1} pages={[1, 2, 3]} />
        </section>
      </div>
    </RootLayout>
  )
}
