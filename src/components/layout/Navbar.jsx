import Avatar from '@/components/ui/Avatar'
import Button from '@/components/ui/Button'
import Logo from '@/components/ui/Logo'
import { MenuIcon, SearchIcon } from '@/components/ui/Icons'
import cx from '@/lib/cx'

const linkClass = (active) =>
  cx(
    'inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium hover:text-text',
    active ? 'bg-surface text-text' : 'text-text-muted',
  )

export default function Navbar({ user = null, current }) {
  const links = [
    { href: '/', label: 'Home', id: 'home' },
    { href: '/explore', label: 'Explore', id: 'explore' },
    ...(user
      ? [{ href: '/dashboard', label: 'Dashboard', id: 'dashboard' }]
      : []),
  ]

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-bg">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <Logo />
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center">
              {links.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    aria-current={current === link.id ? 'page' : undefined}
                    className={linkClass(current === link.id)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          {/* lg and up: compact search. Below lg: a link to the Explore page. */}
          <form
            role="search"
            action="/explore"
            className="relative hidden lg:block"
          >
            <label htmlFor="nav-search" className="sr-only">
              Search articles
            </label>
            <span className="pointer-events-none absolute inset-y-0 start-3 flex items-center text-text-subtle">
              <SearchIcon size={16} />
            </span>
            <input
              id="nav-search"
              name="q"
              type="search"
              placeholder="Search"
              className="min-h-9 w-48 rounded-md border border-border-strong bg-surface-raised ps-9 pe-3 text-sm text-text placeholder:text-text-subtle hover:border-text-subtle"
            />
          </form>
          <a
            href="/explore"
            aria-label="Search articles"
            className="inline-flex size-11 items-center justify-center rounded-md text-text-muted hover:bg-surface hover:text-text lg:hidden"
          >
            <SearchIcon />
          </a>

          <div className="hidden items-center gap-2 md:flex">
            {user ? (
              <>
                <Button href="/write" variant="outline" size="sm">
                  Write
                </Button>
                <a
                  href={`/u/${user.username}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-sm font-medium text-text hover:bg-surface"
                >
                  <Avatar name={user.name} size="sm" />
                  <span className="sr-only">{user.name}</span>
                </a>
              </>
            ) : (
              <>
                <a href="/login" className={linkClass(false)}>
                  Log in
                </a>
                <Button href="/register" size="sm">
                  Sign up
                </Button>
              </>
            )}
          </div>

          {/* Mobile menu: native disclosure, no JavaScript */}
          <details className="group relative md:hidden">
            <summary
              aria-label="Menu"
              className="inline-flex size-11 cursor-pointer list-none items-center justify-center rounded-md text-text hover:bg-surface [&::-webkit-details-marker]:hidden"
            >
              <MenuIcon />
            </summary>
            <nav
              aria-label="Mobile"
              className="absolute end-0 top-full mt-2 w-56 rounded-lg border border-border-strong bg-surface-raised p-2"
            >
              <ul className="flex flex-col">
                {links.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      aria-current={current === link.id ? 'page' : undefined}
                      className={cx(linkClass(current === link.id), 'w-full')}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                {user ? (
                  <>
                    <li>
                      <a
                        href="/write"
                        className={cx(linkClass(false), 'w-full')}
                      >
                        Write
                      </a>
                    </li>
                    <li>
                      <a
                        href={`/u/${user.username}`}
                        className={cx(linkClass(false), 'w-full')}
                      >
                        Profile
                      </a>
                    </li>
                  </>
                ) : (
                  <>
                    <li>
                      <a
                        href="/login"
                        className={cx(linkClass(false), 'w-full')}
                      >
                        Log in
                      </a>
                    </li>
                    <li className="mt-2 border-t border-border pt-2">
                      <Button href="/register" className="w-full">
                        Sign up
                      </Button>
                    </li>
                  </>
                )}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  )
}
