import cx from '@/lib/cx'
import { toneClass } from '@/lib/tone'

const sizes = {
  xs: 'size-6 text-xs',
  sm: 'size-8 text-xs',
  md: 'size-10 text-sm',
  lg: 'size-16 text-xl',
  xl: 'size-24 text-3xl',
}

const initials = (name) =>
  name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')

// With a photo: pass a descriptive `alt` when the avatar carries meaning,
// or leave it empty when the person's name is already next to it.
// Without a photo: initials, hidden from assistive tech for the same reason.
export default function Avatar({
  name,
  src,
  alt = '',
  size = 'md',
  className = '',
}) {
  const box = cx(
    'inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-semibold',
    src ? 'bg-surface' : toneClass(name),
    sizes[size],
    className,
  )

  if (src) {
    return (
      <span className={box}>
        <img src={src} alt={alt} className="size-full object-cover" />
      </span>
    )
  }

  return (
    <span aria-hidden="true" className={box}>
      {initials(name)}
    </span>
  )
}
