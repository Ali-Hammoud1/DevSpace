import Button from '@/components/ui/Button'

export default function ErrorState({
  title = 'Something went wrong',
  message = 'We could not load this content. Check your connection and try again.',
}) {
  return (
    <div role="alert" className="py-16 text-center">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="mx-auto mt-2 max-w-sm text-text-muted">{message}</p>
      <Button variant="secondary" className="mt-6">
        Try again
      </Button>
    </div>
  )
}
