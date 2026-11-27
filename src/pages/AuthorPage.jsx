import ArticleList from '@/components/articles/ArticleList'
import Pagination from '@/components/articles/Pagination'
import TagBadge from '@/components/articles/TagBadge'
import RootLayout from '@/components/layout/RootLayout'
import Avatar from '@/components/ui/Avatar'
import Button from '@/components/ui/Button'
import { GlobeIcon } from '@/components/ui/Icons'
import Tabs from '@/components/ui/Tabs'
import { articlesByAuthor, currentUser } from '@/data/mock'
import { formatDate } from '@/lib/format'

const author = currentUser
const published = articlesByAuthor(author.username)
const topics = [
  ...new Map(published.flatMap((a) => a.tags).map((t) => [t.slug, t])).values(),
]

export default function AuthorPage() {
  return (
    <RootLayout user={currentUser}>
      <section
        aria-labelledby="author-name"
        className="border-b border-border bg-surface"
      >
        <div className="container-page flex flex-col gap-6 py-12 sm:flex-row sm:items-start sm:gap-8">
          <Avatar name={author.name} size="xl" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1
                  id="author-name"
                  className="text-3xl font-bold tracking-tight"
                >
                  {author.name}
                </h1>
                <p className="text-text-muted">@{author.username}</p>
              </div>
              <Button href="/settings" variant="outline" size="sm">
                Edit profile
              </Button>
            </div>
            <p className="mt-4 max-w-xl text-lg">{author.bio}</p>
            <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-text-muted">
              <div className="flex items-center gap-2">
                <dt className="sr-only">Website</dt>
                <dd className="flex items-center gap-2">
                  <GlobeIcon size={16} />
                  <a
                    href={`https://${author.website}`}
                    className="text-primary hover:text-primary-hover"
                  >
                    {author.website}
                  </a>
                </dd>
              </div>
              <div className="flex items-center gap-2">
                <dt>Joined</dt>
                <dd>
                  <time dateTime={author.joined}>
                    {formatDate(author.joined)}
                  </time>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <div className="container-page grid gap-16 pt-12 lg:grid-cols-[minmax(0,720px)_320px] lg:justify-between">
        <div>
          <Tabs
            label="Profile sections"
            panelId="profile-panel"
            activeId="articles"
            tabs={[
              { id: 'articles', label: 'Articles', count: published.length },
              { id: 'about', label: 'About' },
            ]}
          />
          <div
            id="profile-panel"
            role="tabpanel"
            aria-labelledby="tab-articles"
            className="pt-8"
          >
            <h2 className="sr-only">Published articles</h2>
            <ArticleList articles={published} label="Published articles" />
            <Pagination current={1} pages={[1, 2]} />
          </div>
        </div>

        <aside aria-label="Topics">
          <h2 className="text-sm font-semibold">Writes about</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {topics.map((t) => (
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
