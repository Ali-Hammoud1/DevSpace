import cx from '@/lib/cx'

export default function Skeleton({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={cx(
        'rounded-md bg-border motion-safe:animate-pulse',
        className,
      )}
    />
  )
}
