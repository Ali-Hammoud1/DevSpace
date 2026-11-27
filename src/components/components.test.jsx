import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import Button from '@/components/ui/Button'
import FormField from '@/components/ui/FormField'
import Input from '@/components/ui/Input'
import EmptyState from '@/components/feedback/EmptyState'
import LoadingState from '@/components/feedback/LoadingState'

describe('UI foundation', () => {
  afterEach(cleanup)

  it('Button in the loading state is disabled and marked busy', () => {
    render(<Button loading>Publish</Button>)
    const button = screen.getByRole('button', { name: 'Publish' })

    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')
  })

  it('Button respects the disabled prop', () => {
    render(<Button disabled>Save</Button>)

    expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled()
  })

  it('FormField links hint and error to the control', () => {
    render(
      <FormField id="email" label="Email" hint="Work address" error="Required">
        {(field) => <Input {...field} />}
      </FormField>,
    )
    const input = screen.getByLabelText('Email')

    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAccessibleDescription('Work address Required')
    expect(screen.getByRole('alert')).toHaveTextContent('Required')
  })

  it('FormField without an error is not marked invalid', () => {
    render(
      <FormField id="name" label="Name">
        {(field) => <Input {...field} />}
      </FormField>,
    )

    expect(screen.getByLabelText('Name')).not.toHaveAttribute('aria-invalid')
  })

  it('EmptyState shows its message and action', () => {
    render(
      <EmptyState
        title="No articles yet"
        message="Be the first to publish."
        actionLabel="Write the first article"
        actionHref="/write"
      />,
    )

    expect(
      screen.getByRole('heading', { name: 'No articles yet' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Write the first article' }),
    ).toHaveAttribute('href', '/write')
  })

  it('LoadingState renders five article skeletons by default', () => {
    const { container } = render(<LoadingState />)

    expect(screen.getByRole('status')).toHaveTextContent('Loading…')
    expect(container.querySelectorAll('li')).toHaveLength(5)
  })
})
