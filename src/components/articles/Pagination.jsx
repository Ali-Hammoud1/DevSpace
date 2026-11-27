import cx from '@/lib/cx'
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/ui/Icons'

const item =
  'inline-flex min-h-11 min-w-11 items-center justify-center rounded-md px-3 text-sm font-medium'

// Static pagination: the current page and range are passed in, nothing is computed.
export default function Pagination({ current = 1, pages = [1, 2, 3, '…', 8] }) {
  const last = pages[pages.length - 1]

  return (
    <nav aria-label="Pagination" className="mt-12">
      <ul className="flex flex-wrap items-center gap-1">
        <li>
          {current === 1 ? (
            <span
              aria-disabled="true"
              className={cx(item, 'gap-1 text-text-subtle opacity-60')}
            >
              <ChevronLeftIcon size={16} />
              Previous
            </span>
          ) : (
            <a
              href={`?page=${current - 1}`}
              className={cx(item, 'gap-1 text-text-muted hover:bg-surface')}
            >
              <ChevronLeftIcon size={16} />
              Previous
            </a>
          )}
        </li>
        {pages.map((page, i) => (
          <li key={`${page}-${i}`}>
            {page === '…' ? (
              <span className={cx(item, 'text-text-subtle')}>…</span>
            ) : (
              <a
                href={`?page=${page}`}
                aria-current={page === current ? 'page' : undefined}
                aria-label={`Page ${page}`}
                className={cx(
                  item,
                  page === current
                    ? 'bg-primary text-on-primary'
                    : 'text-text-muted hover:bg-surface',
                )}
              >
                {page}
              </a>
            )}
          </li>
        ))}
        <li>
          {current === last ? (
            <span
              aria-disabled="true"
              className={cx(item, 'gap-1 text-text-subtle opacity-60')}
            >
              Next
              <ChevronRightIcon size={16} />
            </span>
          ) : (
            <a
              href={`?page=${current + 1}`}
              className={cx(item, 'gap-1 text-text-muted hover:bg-surface')}
            >
              Next
              <ChevronRightIcon size={16} />
            </a>
          )}
        </li>
      </ul>
    </nav>
  )
}
