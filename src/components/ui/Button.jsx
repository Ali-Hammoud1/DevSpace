import cx from '@/lib/cx'
import { SpinnerIcon } from './Icons'

const base =
  'inline-flex items-center justify-center gap-2 rounded-md font-semibold whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-50 aria-busy:pointer-events-none'

// Primary is for the one main action on a screen. Everything else is
// secondary, outline or ghost.
const variants = {
  primary:
    'bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-hover',
  secondary:
    'border border-border-strong bg-surface text-text hover:bg-border active:bg-border-strong',
  outline:
    'border border-border-strong bg-transparent text-text hover:bg-surface active:bg-border',
  ghost: 'text-text-muted hover:bg-surface hover:text-text active:bg-border',
  destructive:
    'bg-danger text-on-primary hover:bg-danger-hover active:bg-danger-hover',
  'destructive-ghost': 'text-danger hover:bg-surface active:bg-border',
  'destructive-outline':
    'border border-border-strong bg-surface-raised text-danger hover:bg-surface active:bg-border',
}

const sizes = {
  sm: 'min-h-11 px-3 text-sm sm:min-h-9',
  md: 'min-h-11 px-4 text-sm',
  lg: 'min-h-12 px-6 text-base',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  loading = false,
  disabled = false,
  className = '',
  children,
  ...props
}) {
  const classes = cx(base, variants[variant], sizes[size], className)

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button
      type="button"
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <SpinnerIcon size={16} />}
      {children}
    </button>
  )
}
