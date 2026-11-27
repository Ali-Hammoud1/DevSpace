import Avatar from '@/components/ui/Avatar'
import Button from '@/components/ui/Button'
import Logo from '@/components/ui/Logo'
import cx from '@/lib/cx'
import { currentUser } from '@/data/mock'
import SkipLink from './SkipLink'

const sections = [
  {
    label: 'Workspace',
    items: [{ id: 'articles', label: 'Articles', href: '/dashboard' }],
  },
  {
    label: 'Account',
    items: [
      { id: 'settings', label: 'Settings', href: '/settings' },
      {
        id: 'profile',
        label: 'View profile',
        href: `/u/${currentUser.username}`,
      },
    ],
  },
]

const itemClass = (active) =>
  cx(
    'inline-flex min-h-11 items-center whitespace-nowrap rounded-md px-3 text-sm font-medium lg:w-full lg:min-h-9',
    active
      ? 'bg-surface-sunken text-text'
      : 'text-text-muted hover:bg-surface-sunken hover:text-text',
  )

// Sidebar on lg and up; a scrolling strip of the same links below.
export default function DashboardLayout({ current, children }) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[240px_minmax(0,1fr)]">
      <SkipLink />
      <aside className="border-b border-border bg-surface lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:border-e lg:border-b-0 lg:p-4">
        <div>
          <div className="px-4 pt-2 sm:px-6 lg:px-3 lg:pt-0">
            <Logo />
          </div>
          <nav
            aria-label="Dashboard"
            className="mt-2 overflow-x-auto px-2 pb-2 sm:px-4 lg:mt-6 lg:overflow-visible lg:p-0"
          >
            <ul className="flex gap-1 lg:flex-col lg:gap-6">
              {sections.map((section) => (
                <li key={section.label}>
                  <p className="hidden px-3 pb-1 text-xs font-medium text-text-subtle lg:block">
                    {section.label}
                  </p>
                  <ul className="flex gap-1 lg:flex-col">
                    {section.items.map((item) => (
                      <li key={item.id}>
                        <a
                          href={item.href}
                          aria-current={
                            current === item.id ? 'page' : undefined
                          }
                          className={itemClass(current === item.id)}
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="hidden border-t border-border pt-4 lg:block">
          <div className="flex items-center gap-3 px-3">
            <Avatar name={currentUser.name} size="sm" />
            <div className="min-w-0 text-sm">
              <p className="truncate font-medium text-text">
                {currentUser.name}
              </p>
              <p className="truncate text-text-subtle">
                @{currentUser.username}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="mt-2 w-full justify-start"
          >
            Log out
          </Button>
        </div>
      </aside>

      <main
        id="main-content"
        className="min-w-0 px-4 py-8 sm:px-8 lg:px-12 lg:py-12"
      >
        <div className="max-w-[880px]">{children}</div>
      </main>
    </div>
  )
}
