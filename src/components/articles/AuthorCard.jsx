import Avatar from '@/components/ui/Avatar'
import Button from '@/components/ui/Button'

export default function AuthorCard({ author }) {
  return (
    <section
      aria-labelledby="author-heading"
      className="border-t border-border pt-8"
    >
      <h2 id="author-heading" className="sr-only">
        About the author
      </h2>
      <div className="flex gap-4 sm:gap-6">
        <Avatar name={author.name} size="lg" />
        <div className="min-w-0">
          <p className="text-sm text-text-subtle">Written by</p>
          <p className="text-lg font-semibold text-text">
            <a href={`/u/${author.username}`} className="hover:text-primary">
              {author.name}
            </a>
          </p>
          <p className="mt-2 text-text-muted">{author.bio}</p>
          <Button
            href={`/u/${author.username}`}
            variant="secondary"
            size="sm"
            className="mt-4"
          >
            View profile
          </Button>
        </div>
      </div>
    </section>
  )
}
