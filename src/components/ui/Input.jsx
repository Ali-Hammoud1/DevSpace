import cx from '@/lib/cx'

// Error styling follows `aria-invalid`, so the visual and the semantic
// state can never disagree.
export const fieldClass =
  'block w-full rounded-md border border-border-control bg-surface-raised text-base text-text transition-colors placeholder:text-text-subtle hover:border-text-muted aria-invalid:border-danger disabled:cursor-not-allowed disabled:bg-surface disabled:text-text-subtle disabled:hover:border-border-control'

export default function Input({ className = '', ...props }) {
  return (
    <input className={cx(fieldClass, 'min-h-11 px-3', className)} {...props} />
  )
}
