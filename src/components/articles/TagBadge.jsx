import { toneClass } from '@/lib/tone'

// Tags read as #slug, the way developers write them, in the tone assigned to
// that topic. The hash is decorative; a screen reader announces the slug.
export default function TagBadge({ tag }) {
  return (
    <a
      href={`/tags/${tag.slug}`}
      className={`inline-flex items-center rounded-sm px-2 py-1 text-xs font-medium transition-[filter] hover:brightness-95 ${toneClass(tag.slug)}`}
    >
      <span aria-hidden="true" className="me-px opacity-60">
        #
      </span>
      {tag.slug}
    </a>
  )
}
