import cx from '@/lib/cx'

const art = {
  brackets: (
    <>
      <polyline
        points="150,100 110,150 150,200"
        className="stroke-border-strong"
      />
      <polyline
        points="250,100 290,150 250,200"
        className="stroke-border-strong"
      />
      <line x1="215" y1="95" x2="185" y2="205" className="stroke-primary" />
    </>
  ),
  rings: (
    <>
      <circle cx="200" cy="150" r="90" className="stroke-border" />
      <circle cx="200" cy="150" r="60" className="stroke-border-strong" />
      <circle cx="200" cy="150" r="30" className="stroke-primary" />
    </>
  ),
  grid: (
    <>
      {[100, 150, 200, 250, 300].map((x) => (
        <line
          key={x}
          x1={x}
          y1="60"
          x2={x}
          y2="240"
          className="stroke-border"
        />
      ))}
      {[90, 150, 210].map((y) => (
        <line
          key={y}
          x1="80"
          y1={y}
          x2="320"
          y2={y}
          className="stroke-border"
        />
      ))}
      <rect x="150" y="90" width="100" height="60" className="stroke-primary" />
    </>
  ),
  lines: (
    <>
      <line
        x1="90"
        y1="100"
        x2="240"
        y2="100"
        className="stroke-border-strong"
      />
      <line x1="110" y1="130" x2="290" y2="130" className="stroke-primary" />
      <line
        x1="110"
        y1="160"
        x2="220"
        y2="160"
        className="stroke-border-strong"
      />
      <line
        x1="90"
        y1="190"
        x2="270"
        y2="190"
        className="stroke-border-strong"
      />
    </>
  ),
}

// Neutral, flat placeholder used until real cover images exist.
export default function CoverPlaceholder({
  variant = 'grid',
  label,
  className = '',
}) {
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : 'true'}
      className={cx('block size-full', className)}
      fill="none"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="400" height="300" className="fill-surface" />
      {art[variant]}
    </svg>
  )
}
