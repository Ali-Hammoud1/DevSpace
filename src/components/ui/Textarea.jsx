import cx from '@/lib/cx'
import { fieldClass } from './Input'

export default function Textarea({ className = '', ...props }) {
  return (
    <textarea
      className={cx(fieldClass, 'px-3 py-2 leading-relaxed', className)}
      {...props}
    />
  )
}
