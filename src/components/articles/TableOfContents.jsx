import cx from '@/lib/cx'

export default function TableOfContents({ items, activeId }) {
  return (
    <nav aria-label="Table of contents">
      <ol className="flex flex-col gap-2 border-s border-border text-sm">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={item.id === activeId ? 'location' : undefined}
              className={cx(
                '-ms-px block border-s py-1 hover:text-text',
                item.level === 3 ? 'ps-6' : 'ps-4',
                item.id === activeId
                  ? 'border-primary font-medium text-text'
                  : 'border-transparent text-text-muted',
              )}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
