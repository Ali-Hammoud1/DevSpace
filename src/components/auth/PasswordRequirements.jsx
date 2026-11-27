import { CircleIcon } from '@/components/ui/Icons'

const requirements = [
  'At least 8 characters',
  'One uppercase letter',
  'One number',
]

// Static indicator: no validation, every rule is shown as not yet met.
export default function PasswordRequirements() {
  return (
    <ul aria-label="Password requirements" className="flex flex-col gap-1">
      {requirements.map((rule) => (
        <li
          key={rule}
          className="flex items-center gap-2 text-sm text-text-subtle"
        >
          <CircleIcon size={14} />
          {rule}
        </li>
      ))}
    </ul>
  )
}
