import Button from '@/components/ui/Button'

export default function EmptyState({
  title,
  message,
  actionLabel,
  actionHref,
}) {
  return (
    <div className="py-16 text-center">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="mx-auto mt-2 max-w-sm text-text-muted">{message}</p>
      {actionLabel && (
        <Button href={actionHref} className="mt-6">
          {actionLabel}
        </Button>
      )}
    </div>
  )
}
