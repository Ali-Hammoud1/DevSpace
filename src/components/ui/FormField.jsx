import { AlertIcon } from './Icons'

// Wires label, hint and error to the control. Pass a function as children
// and spread the props it receives onto the control; the ids and
// aria-describedby / aria-invalid are then correct by construction:
//
//   <FormField id="email" label="Email" error={error}>
//     {(field) => <Input {...field} type="email" />}
//   </FormField>
export default function FormField({
  id,
  label,
  hint,
  error,
  optional = false,
  children,
}) {
  const describedBy =
    [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') ||
    undefined

  const field = {
    id,
    'aria-describedby': describedBy,
    'aria-invalid': error ? true : undefined,
  }

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-text">
        {label}
        {optional && (
          <span className="font-normal text-text-subtle"> (optional)</span>
        )}
      </label>
      {typeof children === 'function' ? children(field) : children}
      {hint && (
        <div id={`${id}-hint`} className="text-sm text-text-subtle">
          {hint}
        </div>
      )}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="flex items-start gap-2 text-sm text-danger"
        >
          <AlertIcon size={16} className="mt-0.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  )
}
