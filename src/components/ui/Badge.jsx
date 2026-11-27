import cx from '@/lib/cx'

// Badges carry real status only: Draft, Published. Not decoration.
const variants = {
  neutral: 'border-border-strong text-text-muted',
  success: 'border-success/30 text-success',
  warning: 'border-warning/30 text-warning',
}

export default function Badge({ variant = 'neutral', children }) {
  return (
    <span
      className={cx(
        'inline-flex items-center rounded-sm border px-2 py-1 text-xs font-medium',
        variants[variant],
      )}
    >
      {children}
    </span>
  )
}
