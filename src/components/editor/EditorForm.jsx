import CoverPlaceholder from '@/components/articles/CoverPlaceholder'
import Button from '@/components/ui/Button'
import Chip from '@/components/ui/Chip'
import {
  BoldIcon,
  CodeIcon,
  HeadingIcon,
  ImageIcon,
  ItalicIcon,
  LinkIcon,
  ListIcon,
  QuoteIcon,
} from '@/components/ui/Icons'
import Input from '@/components/ui/Input'
import Tabs from '@/components/ui/Tabs'
import Textarea from '@/components/ui/Textarea'

const emptyDefaults = {
  title: '',
  cover: null,
  tags: [],
  excerpt: '',
  body: '',
}

const tools = [
  { label: 'Bold', Icon: BoldIcon },
  { label: 'Italic', Icon: ItalicIcon },
  { label: 'Heading', Icon: HeadingIcon },
  { label: 'Link', Icon: LinkIcon },
  { label: 'Inline code', Icon: CodeIcon },
  { label: 'Quote', Icon: QuoteIcon },
  { label: 'List', Icon: ListIcon },
]

// The writing canvas: title, Markdown toolbar, body. Nothing else competes
// with the text.
export function EditorCanvas({ defaults = emptyDefaults }) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <label htmlFor="title" className="sr-only">
          Article title
        </label>
        <textarea
          id="title"
          rows={2}
          placeholder="Article title"
          defaultValue={defaults.title}
          className="block w-full resize-none bg-transparent font-serif text-3xl font-bold tracking-tight text-text placeholder:text-text-subtle md:text-4xl lg:text-5xl"
        />
      </div>

      <div>
        <div className="sticky top-16 z-20 flex items-center justify-between gap-4 border-b border-border bg-bg">
          <Tabs
            bare
            label="Editor mode"
            panelId="editor-panel"
            activeId="write"
            tabs={[
              { id: 'write', label: 'Write' },
              { id: 'preview', label: 'Preview' },
            ]}
          />
          <div
            role="toolbar"
            aria-label="Formatting"
            className="-me-2 flex overflow-x-auto"
          >
            {tools.map(({ label, Icon }) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-md text-text-muted hover:bg-surface hover:text-text sm:size-9"
              >
                <Icon size={18} />
              </button>
            ))}
          </div>
        </div>
        <div
          id="editor-panel"
          role="tabpanel"
          aria-labelledby="tab-write"
          className="pt-4"
        >
          <label htmlFor="body" className="sr-only">
            Article body in Markdown
          </label>
          <textarea
            id="body"
            placeholder="Write your article in Markdown…"
            defaultValue={defaults.body}
            className="block min-h-[480px] w-full resize-y bg-transparent font-mono text-base leading-7 text-text placeholder:text-text-subtle"
          />
        </div>
      </div>
    </div>
  )
}

// Everything about the article that is not its text. Lives in the side panel.
export function EditorSettings({ defaults = emptyDefaults, children }) {
  return (
    <div className="flex flex-col gap-8">
      <h2 className="text-base font-semibold">Article settings</h2>

      <div>
        <p className="text-sm font-medium text-text">
          Cover image{' '}
          <span className="font-normal text-text-subtle">(optional)</span>
        </p>
        {defaults.cover ? (
          <div className="mt-2">
            <div className="aspect-[2/1] overflow-hidden rounded-md border border-border">
              <CoverPlaceholder
                variant={defaults.cover}
                label="Current cover image"
              />
            </div>
            <div className="mt-3 flex gap-2">
              <Button variant="secondary" size="sm">
                Replace
              </Button>
              <Button variant="ghost" size="sm">
                Remove
              </Button>
            </div>
          </div>
        ) : (
          <div className="mt-2 flex flex-col items-center gap-3 rounded-md border border-dashed border-border-control bg-bg p-6 text-center">
            <span className="text-text-subtle">
              <ImageIcon size={24} />
            </span>
            <Button variant="secondary" size="sm">
              Choose image
            </Button>
            <p className="text-sm text-text-subtle">
              JPG, PNG or WebP. 1600 × 900 recommended.
            </p>
          </div>
        )}
      </div>

      <div>
        <label htmlFor="tag-input" className="text-sm font-medium text-text">
          Tags
        </label>
        {defaults.tags.length > 0 && (
          <ul className="mt-2 flex flex-wrap gap-2" aria-label="Selected tags">
            {defaults.tags.map((tag) => (
              <li key={tag}>
                <Chip label={tag} removable />
              </li>
            ))}
          </ul>
        )}
        <Input
          id="tag-input"
          placeholder="Search for a tag"
          aria-describedby="tag-input-hint"
          className="mt-2"
        />
        <p id="tag-input-hint" className="mt-2 text-sm text-text-subtle">
          Choose up to 5 tags so readers can find your article.
        </p>
      </div>

      <div>
        <label htmlFor="excerpt" className="text-sm font-medium text-text">
          Excerpt{' '}
          <span className="font-normal text-text-subtle">(optional)</span>
        </label>
        <Textarea
          id="excerpt"
          rows={4}
          defaultValue={defaults.excerpt}
          aria-describedby="excerpt-hint"
          className="mt-2"
        />
        <p id="excerpt-hint" className="mt-2 text-sm text-text-subtle">
          Shown on article cards and in search results.
        </p>
      </div>

      {children}
    </div>
  )
}
