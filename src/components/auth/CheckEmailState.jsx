import Button from '@/components/ui/Button'
import { MailIcon } from '@/components/ui/Icons'

export default function CheckEmailState({ email = 'layla@example.com' }) {
  return (
    <div>
      <span className="inline-flex size-12 items-center justify-center rounded-md bg-primary-soft text-primary">
        <MailIcon size={24} />
      </span>
      <h1 className="mt-6 text-3xl font-bold tracking-tight">
        Check your email
      </h1>
      <p className="mt-2 text-text-muted">
        We sent a confirmation link to{' '}
        <span className="font-medium text-text">{email}</span>. Open it to
        finish creating your account.
      </p>
      <Button href="/login" variant="secondary" className="mt-8 w-full">
        Back to login
      </Button>
      <p className="mt-6 text-sm text-text-muted">
        Did not receive it?{' '}
        <button
          type="button"
          className="inline-flex min-h-11 items-center font-medium text-primary hover:text-primary-hover"
        >
          Resend email
        </button>
      </p>
    </div>
  )
}
