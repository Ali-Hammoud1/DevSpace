import Logo from '@/components/ui/Logo'
import SkipLink from './SkipLink'

// Decorative: a Markdown draft, the thing people come here to write.
function DraftPreview() {
  return (
    <pre
      aria-hidden="true"
      className="overflow-hidden rounded-md border border-secondary-line bg-secondary-raised p-4 font-mono text-sm leading-6 text-on-secondary-muted"
    >
      <span className="text-code-keyword"># Understanding closures</span>
      {'\n\n'}A closure is a function that{'\n'}remembers the variables around
      it.{'\n\n'}
      <span className="text-code-string">```js</span>
      {'\n'}const counter = createCounter(){'\n'}
      <span className="text-code-string">```</span>
    </pre>
  )
}

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <SkipLink />
      <aside className="hidden bg-secondary text-on-secondary lg:flex lg:flex-col lg:justify-between lg:p-12">
        <Logo inverse />
        <div className="flex flex-col gap-8">
          <p className="max-w-sm font-serif text-3xl font-bold tracking-tight">
            Write down what you learned while it is still fresh.
          </p>
          <DraftPreview />
        </div>
      </aside>

      <div className="flex min-h-screen flex-col px-4 py-6 sm:px-6 lg:min-h-0 lg:justify-center lg:py-12">
        <div className="lg:hidden">
          <Logo />
        </div>
        <main
          id="main-content"
          className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center py-12 lg:flex-none lg:py-0"
        >
          {children}
        </main>
      </div>
    </div>
  )
}
