import Avatar from '@/components/ui/Avatar'
import { formatDate } from '@/lib/format'

export default function ArticleMeta({ article, size = 'sm' }) {
  const { author, date, readingTime } = article

  if (size === 'lg') {
    return (
      <div className="flex items-center gap-3">
        <Avatar name={author.name} size="md" />
        <div className="text-sm">
          <a
            href={`/u/${author.username}`}
            className="font-medium text-text hover:text-primary"
          >
            {author.name}
          </a>
          <p className="text-text-muted">
            <time dateTime={date}>{formatDate(date)}</time>
            <span aria-hidden="true"> · </span>
            {readingTime} min read
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-text-muted">
      <Avatar name={author.name} size="xs" />
      <a
        href={`/u/${author.username}`}
        className="font-medium text-text hover:text-primary"
      >
        {author.name}
      </a>
      <span aria-hidden="true">·</span>
      <time dateTime={date}>{formatDate(date)}</time>
    </div>
  )
}
