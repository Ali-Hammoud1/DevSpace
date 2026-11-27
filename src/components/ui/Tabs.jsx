import cx from '@/lib/cx'

// Visual-only tab strip. Does not switch panels.
export default function Tabs({ label, tabs, activeId, panelId, bare = false }) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className={cx('flex gap-6', !bare && 'border-b border-border')}
    >
      {tabs.map((tab) => {
        const active = tab.id === activeId
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={active}
            aria-controls={panelId}
            tabIndex={active ? 0 : -1}
            className={cx(
              '-mb-px inline-flex min-h-11 items-center gap-2 border-b-2 text-sm font-medium',
              active
                ? 'border-primary text-text'
                : 'border-transparent text-text-muted hover:text-text',
            )}
          >
            {tab.label}
            {tab.count != null && (
              <span className="text-text-subtle">{tab.count}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}
