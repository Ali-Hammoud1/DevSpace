import RootLayout from '@/components/layout/RootLayout'
import Button from '@/components/ui/Button'

export default function NotFoundPage() {
  return (
    <RootLayout>
      <section className="container-page py-16 sm:py-24">
        <div className="max-w-xl">
          <p className="font-mono text-sm text-primary">Error 404</p>
          <h1 className="mt-4 font-serif text-4xl font-bold tracking-tight text-balance lg:text-5xl">
            This page does not exist.
          </h1>
          <p className="mt-4 text-lg text-text-muted">
            The link may be broken, or the article may have been unpublished by
            its author.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/" size="lg">
              Return home
            </Button>
            <Button href="/explore" variant="secondary" size="lg">
              Explore articles
            </Button>
          </div>

          <pre
            aria-hidden="true"
            className="mt-12 overflow-x-auto rounded-md bg-code-bg p-4 font-mono text-sm leading-7 text-code-text"
          >
            <span className="text-code-dim">GET</span> /articles/missing{'\n'}
            <span className="text-code-string">404</span> Not Found
          </pre>
        </div>
      </section>
    </RootLayout>
  )
}
