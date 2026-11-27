import cx from '@/lib/cx'
import { XIcon } from './Icons'

// Visual-only filter control. `removable` shows an active chip with a remove
// button; otherwise it renders a toggle button.
export default function Chip({ label, pressed = false, removable = false }) {
  if (removable) {
    return (
      <span className="inline-flex items-center rounded-md border border-primary/30 bg-primary-soft ps-3 text-sm font-medium text-primary">
        {label}
        <button
          type="button"
          aria-label={`Remove ${label}`}
          className="inline-flex size-11 items-center justify-center rounded-md hover:text-primary-hover sm:size-9"
        >
          <XIcon size={14} />
        </button>
      </span>
    )
  }

  return (
    <button
      type="button"
      aria-pressed={pressed}
      className={cx(
        'min-h-11 rounded-md border px-3 text-sm sm:min-h-9',
        pressed
          ? 'border-primary/30 bg-primary-soft font-medium text-primary'
          : 'border-border-strong bg-surface-raised text-text-muted hover:bg-surface hover:text-text',
      )}
    >
      {label}
    </button>
  )
}
