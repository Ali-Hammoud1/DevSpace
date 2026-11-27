import DashboardLayout from '@/components/layout/DashboardLayout'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import Tabs from '@/components/ui/Tabs'
import { articlesByAuthor, currentUser, drafts } from '@/data/mock'
import { formatDate } from '@/lib/format'

const published = articlesByAuthor(currentUser.username)

// One grid for header and rows so the columns line up from md.
const columns = 'md:grid-cols-[minmax(0,1fr)_112px_128px_128px] md:gap-4'

export default function DashboardPage() {
  return (
    <DashboardLayout current="articles">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Articles</h1>
          <p className="mt-2 text-text-muted">
            Welcome back, {currentUser.name.split(' ')[0]}. Manage your drafts
            and published articles.
          </p>
        </div>
        <Button href="/write">New article</Button>
      </div>

      <div className="mt-8">
        <Tabs
          label="Article status"
          panelId="articles-panel"
          activeId="published"
          tabs={[
            { id: 'published', label: 'Published', count: published.length },
            { id: 'drafts', label: 'Drafts', count: drafts.length },
          ]}
        />
        <div
          id="articles-panel"
          role="tabpanel"
          aria-labelledby="tab-published"
        >
          <h2 className="sr-only">Published articles</h2>

          <div
            aria-hidden="true"
            className={`hidden items-center border-b border-border px-4 py-3 text-xs font-medium text-text-subtle md:grid ${columns}`}
          >
            <span>Title</span>
            <span>Status</span>
            <span>Updated</span>
            <span />
          </div>

          <ul>
            {published.map((article) => (
              <li
                key={article.slug}
                className={`grid items-center gap-x-4 gap-y-3 border-b border-border px-4 py-4 hover:bg-surface ${columns}`}
              >
                <h3 className="min-w-0 text-base font-medium leading-snug md:truncate">
                  <a href="/write/1" className="hover:text-primary">
                    {article.title}
                  </a>
                </h3>
                <div className="flex items-center gap-3 text-sm text-text-muted md:contents">
                  <span>
                    <Badge variant="success">Published</Badge>
                  </span>
                  <span>
                    <span className="md:hidden">Updated </span>
                    <time dateTime={article.updated}>
                      {formatDate(article.updated)}
                    </time>
                  </span>
                </div>
                <div className="flex gap-1 md:justify-end">
                  <Button
                    href="/write/1"
                    variant="ghost"
                    size="sm"
                    aria-label={`Edit ${article.title}`}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="destructive-ghost"
                    size="sm"
                    popoverTarget="delete-dialog"
                    aria-label={`Delete ${article.title}`}
                  >
                    Delete
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Modal
        id="delete-dialog"
        title="Delete this article?"
        description="It will be permanently removed. This cannot be undone."
      >
        <Button
          variant="secondary"
          popoverTarget="delete-dialog"
          popoverTargetAction="hide"
        >
          Cancel
        </Button>
        <Button
          variant="destructive"
          popoverTarget="delete-dialog"
          popoverTargetAction="hide"
        >
          Delete
        </Button>
      </Modal>
    </DashboardLayout>
  )
}
