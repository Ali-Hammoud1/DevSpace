import ArticleContent from '@/components/articles/ArticleContent'
import ArticleHeader from '@/components/articles/ArticleHeader'
import AuthorCard from '@/components/articles/AuthorCard'
import CodeBlock from '@/components/articles/CodeBlock'
import CoverPlaceholder from '@/components/articles/CoverPlaceholder'
import TableOfContents from '@/components/articles/TableOfContents'
import RootLayout from '@/components/layout/RootLayout'
import { ChevronDownIcon } from '@/components/ui/Icons'
import { articles } from '@/data/mock'
import { formatDate } from '@/lib/format'
import { useParams } from 'react-router'
import NotFoundPage from '@/pages/NotFoundPage'

const toc = [
  { id: 'what-is-a-closure', label: 'What a closure actually is', level: 2 },
  { id: 'a-counter-step-by-step', label: 'A counter, step by step', level: 2 },
  { id: 'closures-in-loops', label: 'Closures in loops', level: 2 },
  { id: 'the-var-trap', label: 'The classic var trap', level: 3 },
  { id: 'fixing-it-with-let', label: 'Fixing it with let', level: 3 },
  { id: 'practical-uses', label: 'Practical uses', level: 2 },
  { id: 'common-pitfalls', label: 'Common pitfalls', level: 2 },
]

export default function ArticlePage() {
  const { slug } = useParams()
  const article = articles.find((a) => a.slug === slug)
  if (!article) {
    return <NotFoundPage />
  }
  const more = articles
    .filter(
      (a) =>
        a.author.username === article.author.username &&
        a.slug !== article.slug,
    )
    .slice(0, 2)

  return (
    <RootLayout>
      <article>
        <div className="container-read pt-12">
          <ArticleHeader article={article} />
        </div>

        <figure className="mx-auto mt-12 max-w-[960px] px-4 sm:px-6">
          <div className="aspect-[2/1] overflow-hidden rounded-md border border-border">
            <CoverPlaceholder
              variant={article.cover}
              label="Cover illustration: angle brackets around a slash"
            />
          </div>
        </figure>

        <div className="container-page mt-12 xl:grid xl:grid-cols-[1fr_minmax(0,720px)_1fr] xl:gap-8">
          <div className="mx-auto mb-8 max-w-[720px] xl:hidden">
            <details className="group rounded-md border border-border">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between px-4 text-sm font-medium [&::-webkit-details-marker]:hidden">
                Contents
                <ChevronDownIcon
                  size={18}
                  className="text-text-subtle transition-transform group-open:rotate-180"
                />
              </summary>
              <div className="px-4 pb-4">
                <TableOfContents items={toc} />
              </div>
            </details>
          </div>

          <ArticleContent className="xl:col-start-2 xl:row-start-1">
            <p dir="auto">
              Closures have a reputation for being difficult, but the idea is
              small. A function can read variables from the place where it was
              written, even after that place has finished running. That is the
              whole trick, and most of the surprises in JavaScript scoping come
              from it.
            </p>

            <h2 dir="auto" id="what-is-a-closure">
              What a closure actually is
            </h2>
            <p dir="auto">
              Every function in JavaScript carries a reference to the scope it
              was created in. When the function runs later, it looks up free
              variables through that reference, not through the place where it
              was called. A <code>closure</code> is simply that pairing of a
              function and its surrounding scope.
            </p>
            <blockquote dir="auto">
              A closure does not copy values. It keeps access to the variables
              themselves.
            </blockquote>

            <h2 dir="auto" id="a-counter-step-by-step">
              A counter, step by step
            </h2>
            <p dir="auto">
              The smallest useful example is a counter factory. Each call to{' '}
              <code>createCounter</code> creates a fresh <code>count</code>{' '}
              variable, and the returned function keeps it alive.
            </p>
            <CodeBlock
              language="javascript"
              code={`function createCounter() {
  let count = 0

  return function increment() {
    count += 1
    return count
  }
}

const counter = createCounter()
counter() // 1
counter() // 2`}
            />
            <p dir="auto">
              Nothing outside <code>increment</code> can read or change{' '}
              <code>count</code>. Calling <code>createCounter</code> again
              produces an independent counter with its own variable.
            </p>

            <h2 dir="auto" id="closures-in-loops">
              Closures in loops
            </h2>
            <p dir="auto">
              Loops are where closures most often surprise people, because the
              answer depends on how the loop variable is declared.
            </p>

            <h3 dir="auto" id="the-var-trap">
              The classic var trap
            </h3>
            <p dir="auto">
              With <code>var</code>, the loop shares a single variable across
              every iteration. By the time the timers fire, the loop has
              finished and that variable holds its final value.
            </p>
            <CodeBlock
              language="javascript"
              code={`for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0)
}
// logs 3, 3, 3`}
            />

            <h3 dir="auto" id="fixing-it-with-let">
              Fixing it with let
            </h3>
            <p dir="auto">
              <code>let</code> creates a new binding for each iteration, so each
              callback closes over its own value.
            </p>
            <CodeBlock
              language="javascript"
              code={`for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0)
}
// logs 0, 1, 2`}
            />

            <p dir="auto">The difference in one place:</p>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Keyword</th>
                    <th scope="col">Binding per iteration</th>
                    <th scope="col">Logs</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <code>var</code>
                    </td>
                    <td>One shared binding</td>
                    <td>3, 3, 3</td>
                  </tr>
                  <tr>
                    <td>
                      <code>let</code>
                    </td>
                    <td>A new binding each time</td>
                    <td>0, 1, 2</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 dir="auto" id="practical-uses">
              Practical uses
            </h2>
            <p dir="auto">
              You use closures constantly, often without naming them:
            </p>
            <ul>
              <li dir="auto">Keeping private state without a class.</li>
              <li dir="auto">Building configured functions with factories.</li>
              <li dir="auto">
                Event handlers and callbacks that need data from where they were
                created.
              </li>
              <li dir="auto">Caching results, as in memoization.</li>
            </ul>
            <p dir="auto">
              Memoization is a good example of the pattern. The cache lives in
              the closure, invisible to callers.
            </p>
            <CodeBlock
              language="javascript"
              code={`function memoize(fn) {
  const cache = new Map()

  return (arg) => {
    if (!cache.has(arg)) cache.set(arg, fn(arg))
    return cache.get(arg)
  }
}`}
            />

            <h2 dir="auto" id="common-pitfalls">
              Common pitfalls
            </h2>
            <p dir="auto">
              Because a closure keeps its variables alive, a long-lived function
              can hold on to large objects it no longer needs. If a callback
              only needs one field, capture that field instead of the whole
              object. And when state seems to be &ldquo;stuck&rdquo; at an old
              value, check which scope the function actually closed over.
            </p>
            <p dir="auto">
              Once you can trace which variables a function can see and when
              they were created, closures stop being a puzzle and become a tool
              you reach for on purpose.
            </p>
          </ArticleContent>

          <aside
            aria-label="Table of contents"
            className="hidden xl:col-start-3 xl:row-start-1 xl:block xl:self-start xl:sticky xl:top-24"
          >
            <p className="mb-4 text-sm font-semibold">Contents</p>
            <TableOfContents items={toc} activeId="what-is-a-closure" />
          </aside>
        </div>

        <footer className="container-read mt-16 flex flex-col gap-12">
          <p className="text-sm text-text-subtle">
            Last updated{' '}
            <time dateTime={article.updated}>
              {formatDate(article.updated)}
            </time>
          </p>
          <AuthorCard author={article.author} />

          <section aria-labelledby="more-heading">
            <h2 dir="auto" id="more-heading" className="text-xl font-semibold">
              More from {article.author.name}
            </h2>
            <ul className="mt-4">
              {more.map((a) => (
                <li
                  key={a.slug}
                  className="border-b border-border py-4 last:border-b-0"
                >
                  <h3 className="font-serif text-xl font-semibold leading-snug">
                    <a
                      href={`/articles/${a.slug}`}
                      className="hover:text-primary"
                    >
                      {a.title}
                    </a>
                  </h3>
                  <p className="mt-1 text-sm text-text-muted">
                    <time dateTime={a.date}>{formatDate(a.date)}</time>
                    <span aria-hidden="true"> · </span>
                    {a.readingTime} min read
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </footer>
      </article>
    </RootLayout>
  )
}
