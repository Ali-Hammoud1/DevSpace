import AuthLayout from '@/components/layout/AuthLayout'
import Button from '@/components/ui/Button'
import FormField from '@/components/ui/FormField'
import Input from '@/components/ui/Input'
import PasswordInput from '@/components/ui/PasswordInput'

export default function LoginPage() {
  return (
    <AuthLayout>
      <h1 className="text-3xl font-bold tracking-tight">Welcome back</h1>
      <p className="mt-2 text-text-muted">
        Log in to write and manage your articles.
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
        <div>
          <FormField id="password" label="Password">
            {(field) => (
              <PasswordInput {...field} autoComplete="current-password" />
            )}
          </FormField>
          <a
            href="/forgot-password"
            className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-primary hover:text-primary-hover"
          >
            Forgot password?
          </a>
        </div>

        <Button type="button" size="lg" className="w-full">
          Log in
        </Button>
      </form>

      <p className="mt-8 text-sm text-text-muted">
        New to DevSpace?{' '}
        <a
          href="/register"
          className="font-medium text-primary hover:text-primary-hover"
        >
          Create an account
        </a>
      </p>
    </AuthLayout>
  )
}
