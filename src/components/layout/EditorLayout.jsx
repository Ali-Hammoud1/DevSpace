import { ArrowLeftIcon } from '@/components/ui/Icons'
import SkipLink from './SkipLink'

// Ghost-style split: the writing canvas on the left, article settings in a
// panel on the right from lg. Below lg the settings follow the canvas.
export default function EditorLayout({ status, actions, settings, children }) {
  return (
    <div className="min-h-screen">
      <SkipLink />
      <header className="sticky top-0 z-30 border-b border-border bg-bg">
        <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2 sm:gap-4">
            <a
              href="/dashboard"
              className="inline-flex min-h-11 items-center gap-2 rounded-md pe-2 text-sm font-medium text-text-muted hover:text-text"
            >
              <ArrowLeftIcon size={18} />
              <span className="sr-only sm:not-sr-only">Back to Dashboard</span>
            </a>
            <div className="min-w-0 truncate text-sm text-text-subtle">
              {status}
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">{actions}</div>
        </div>
      </header>

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_320px]">
        <main
          id="main-content"
          className="container-read min-w-0 py-8 sm:py-12"
        >
          {children}
        </main>
        <aside
          aria-label="Article settings"
          className="border-t border-border bg-surface px-4 py-8 sm:px-6 lg:sticky lg:top-16 lg:h-[calc(100dvh-64px)] lg:overflow-y-auto lg:border-s lg:border-t-0"
        >
          {settings}
        </aside>
      </div>
    </div>
  )
}
