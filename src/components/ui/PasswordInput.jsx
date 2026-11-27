import { EyeIcon } from './Icons'
import Input from './Input'

// The show/hide control is presentational for now. When it is wired up, flip
// the input between type="password" and type="text" and keep `aria-pressed`
// in sync.
export default function PasswordInput(props) {
  return (
    <div className="relative">
      <Input type="password" className="pe-12" {...props} />
      <button
        type="button"
        aria-label="Show password"
        aria-pressed="false"
        className="absolute inset-y-0 end-0 inline-flex w-11 items-center justify-center rounded-md text-text-muted hover:text-text"
      >
        <EyeIcon />
      </button>
    </div>
  )
}
