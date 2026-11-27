import AuthLayout from '@/components/layout/AuthLayout'
import Button from '@/components/ui/Button'
import FormField from '@/components/ui/FormField'
import Input from '@/components/ui/Input'

export default function ForgotPasswordPage() {
  return (
    <AuthLayout>
      <h1 className="text-3xl font-bold tracking-tight">Reset your password</h1>
      <p className="mt-2 text-text-muted">
        Enter the email address you signed up with and we will send you a link
        to choose a new password.
      </p>

      <form className="mt-8 flex flex-col gap-6" noValidate>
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
        <Button size="lg" className="w-full">
          Send reset link
        </Button>
      </form>

      <p className="mt-8 text-sm">
        <a
          href="/login"
          className="font-medium text-primary hover:text-primary-hover"
        >
          Return to login
        </a>
      </p>
    </AuthLayout>
  )
}
