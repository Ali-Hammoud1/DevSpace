import Logo from '@/components/ui/Logo'

const links = [
  { href: '/explore', label: 'Explore' },
  { href: '/write', label: 'Write' },
  { href: '/login', label: 'Log in' },
]

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-surface">
      <div className="container-page flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Logo />
          <p className="text-sm text-text-muted">
            A publication for developers who write about what they build.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-4 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center text-text-muted hover:text-text"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="inline-flex min-h-11 items-center text-text-subtle">
              © 2026 DevSpace
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
