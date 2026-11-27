import Skeleton from '@/components/ui/Skeleton'

// Mirrors ArticleCard and ArticleList so the page does not jump when real
// content arrives: same rows, same dividers, same cover size.
function ArticleCardSkeleton() {
  return (
    <li className="border-b border-border py-8 first:pt-0 last:border-b-0">
      <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <Skeleton className="size-6 rounded-full" />
            <Skeleton className="h-4 w-40" />
          </div>
          <Skeleton className="mt-3 h-8 w-3/4" />
          <Skeleton className="mt-3 h-4 w-full" />
          <Skeleton className="mt-2 h-4 w-2/3" />
          <div className="mt-4 flex gap-2">
            <Skeleton className="h-6 w-20" />
            <Skeleton className="h-6 w-16" />
          </div>
        </div>
        <Skeleton className="order-first aspect-video w-full sm:order-last sm:aspect-[4/3] sm:w-40 sm:shrink-0" />
      </div>
    </li>
  )
}

export default function LoadingState({ rows = 5 }) {
  return (
    <div role="status">
      <span className="sr-only">Loading…</span>
      <ul aria-hidden="true">
        {Array.from({ length: rows }, (_, i) => (
          <ArticleCardSkeleton key={i} />
        ))}
      </ul>
    </div>
  )
}
