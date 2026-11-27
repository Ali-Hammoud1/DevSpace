import { EditorCanvas, EditorSettings } from '@/components/editor/EditorForm'
import EditorLayout from '@/components/layout/EditorLayout'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import { articles } from '@/data/mock'
import { formatDate } from '@/lib/format'

const article = articles[0]

const defaults = {
  title: article.title,
  cover: article.cover,
  tags: article.tags.map((t) => t.name),
  excerpt: article.excerpt,
  body: `A closure is a function that remembers the variables around it.

## What a closure actually is

Every function carries a reference to the scope it was created in. When the
function runs later, it looks up free variables through that reference.

## A counter, step by step

\`\`\`js
function createCounter() {
  let count = 0

  return function increment() {
    count += 1
    return count
  }
}
\`\`\`
`,
}

// `status` is a static visual variant: 'published' (default) or 'draft'.
export default function EditArticlePage({ status = 'published' }) {
  const published = status === 'published'

  return (
    <EditorLayout
      status={
        <span className="inline-flex items-center gap-3">
          <Badge variant={published ? 'success' : 'warning'}>
            {published ? 'Published' : 'Draft'}
          </Badge>
          <span className="hidden sm:inline">
            Last saved {formatDate(article.updated)}
          </span>
        </span>
      }
      settings={
        <EditorSettings defaults={defaults}>
          <section
            aria-labelledby="delete-heading"
            className="border-t border-border pt-8"
          >
            <h2 id="delete-heading" className="text-base font-semibold">
              Delete article
            </h2>
            <p className="mt-2 text-sm text-text-muted">
              Deleting an article removes it permanently. This cannot be undone.
            </p>
            <Button
              variant="destructive-outline"
              size="sm"
              className="mt-4"
              popoverTarget="delete-article-dialog"
            >
              Delete article
            </Button>
          </section>
        </EditorSettings>
      }
      actions={
        <>
          <Button variant="secondary" size="sm">
            <span className="sm:hidden">Save</span>
            <span className="hidden sm:inline">Save changes</span>
          </Button>
          {published ? (
            <Button variant="outline" size="sm">
              Unpublish
            </Button>
          ) : (
            <Button size="sm">Publish</Button>
          )}
        </>
      }
    >
      <h1 className="sr-only">Edit article</h1>
      <EditorCanvas defaults={defaults} />

      <Modal
        id="delete-article-dialog"
        title="Delete this article?"
        description={`“${article.title}” will be permanently removed. This cannot be undone.`}
      >
        <Button
          variant="secondary"
          popoverTarget="delete-article-dialog"
          popoverTargetAction="hide"
        >
          Cancel
        </Button>
        <Button
          variant="destructive"
          popoverTarget="delete-article-dialog"
          popoverTargetAction="hide"
        >
          Delete
        </Button>
      </Modal>
    </EditorLayout>
  )
}
