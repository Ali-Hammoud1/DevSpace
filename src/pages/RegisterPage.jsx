import CheckEmailState from '@/components/auth/CheckEmailState'
import PasswordRequirements from '@/components/auth/PasswordRequirements'
import AuthLayout from '@/components/layout/AuthLayout'
import Button from '@/components/ui/Button'
import FormField from '@/components/ui/FormField'
import Input from '@/components/ui/Input'
import PasswordInput from '@/components/ui/PasswordInput'

// `step` is a static visual variant: 'form' (default) or 'check-email'.
export default function RegisterPage({ step = 'form' }) {
  if (step === 'check-email') {
    return (
      <AuthLayout>
        <CheckEmailState />
      </AuthLayout>
    )
  }

  return (
    <AuthLayout>
      <h1 className="text-3xl font-bold tracking-tight">Create your account</h1>
      <p className="mt-2 text-text-muted">
        Start publishing on DevSpace in a minute.
      </p>

      <form className="mt-8 flex flex-col gap-6" noValidate>
        <FormField id="full-name" label="Full name">
          {(field) => <Input {...field} autoComplete="name" />}
        </FormField>
        <FormField
          id="username"
          label="Username"
          hint="Letters, numbers and underscores. This becomes your profile address."
        >
          {(field) => <Input {...field} autoComplete="username" />}
        </FormField>
        <FormField id="email" label="Email">
          {(field) => (
            <Input
              {...field}
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
            />
          )}
        </FormField>
        <FormField
          id="password"
          label="Password"
          hint={<PasswordRequirements />}
        >
          {(field) => <PasswordInput {...field} autoComplete="new-password" />}
        </FormField>

        <Button size="lg" className="w-full">
          Create account
        </Button>
      </form>

      <p className="mt-8 text-sm text-text-muted">
        Already have an account?{' '}
        <a
          href="/login"
          className="font-medium text-primary hover:text-primary-hover"
        >
          Log in
        </a>
      </p>
    </AuthLayout>
  )
}
