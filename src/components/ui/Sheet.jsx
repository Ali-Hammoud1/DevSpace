import { XIcon } from './Icons'

// Bottom sheet on phones, centred panel from `sm` up. Built on the native
// Popover API: opens from any element with `popoverTarget={id}`, closes with
// Esc, a tap on the backdrop, or the close button. Focus returns to the
// trigger when it closes.
export default function Sheet({ id, title, children }) {
  return (
    <div
      id={id}
      popover="auto"
      role="dialog"
      aria-labelledby={`${id}-title`}
      className="sheet max-h-[85dvh] w-full max-w-lg overflow-y-auto rounded-t-lg border border-border-strong bg-surface-raised p-6 text-text sm:rounded-lg"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 id={`${id}-title`} className="text-lg font-semibold">
          {title}
        </h2>
        <button
          type="button"
          popoverTarget={id}
          popoverTargetAction="hide"
          aria-label="Close"
          className="-me-3 inline-flex size-11 items-center justify-center rounded-md text-text-muted hover:bg-surface hover:text-text"
        >
          <XIcon />
        </button>
      </div>
      <div className="mt-6">{children}</div>
    </div>
  )
}
