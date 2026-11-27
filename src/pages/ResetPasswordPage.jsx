import PasswordRequirements from '@/components/auth/PasswordRequirements'
import AuthLayout from '@/components/layout/AuthLayout'
import Button from '@/components/ui/Button'
import FormField from '@/components/ui/FormField'
import PasswordInput from '@/components/ui/PasswordInput'

export default function ResetPasswordPage() {
  return (
    <AuthLayout>
      <h1 className="text-3xl font-bold tracking-tight">
        Choose a new password
      </h1>
      <p className="mt-2 text-text-muted">
        Pick something you have not used on DevSpace before.
      </p>

      <form className="mt-8 flex flex-col gap-6" noValidate>
        <FormField
          id="new-password"
          label="New password"
          hint={<PasswordRequirements />}
        >
          {(field) => <PasswordInput {...field} autoComplete="new-password" />}
        </FormField>
        <FormField id="confirm-password" label="Confirm password">
          {(field) => <PasswordInput {...field} autoComplete="new-password" />}
        </FormField>
        <Button size="lg" className="w-full">
          Reset password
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
