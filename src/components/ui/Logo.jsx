// A terminal prompt in a dark square: the one brand mark. `inverse` is for
// dark surfaces.
export default function Logo({ inverse = false, className = '' }) {
  return (
    <a
      href="/"
      className={`inline-flex min-h-11 items-center gap-2 text-lg font-semibold tracking-tight ${inverse ? 'text-on-secondary' : 'text-text'} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`inline-flex size-6 items-center justify-center rounded-sm font-mono text-xs ${inverse ? 'bg-primary text-on-primary' : 'bg-secondary text-on-secondary'}`}
      >
        &gt;_
      </span>
      DevSpace
    </a>
  )
}
