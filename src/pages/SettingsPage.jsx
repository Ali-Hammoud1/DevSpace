import DashboardLayout from '@/components/layout/DashboardLayout'
import Avatar from '@/components/ui/Avatar'
import Button from '@/components/ui/Button'
import FormField from '@/components/ui/FormField'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import { currentUser } from '@/data/mock'

// Linear-style row: what it is on the left, the controls on the right.
function Section({ title, description, children }) {
  return (
    <section className="grid gap-6 border-t border-border py-8 md:grid-cols-[200px_minmax(0,1fr)] md:gap-12">
      <div>
        <h2 className="text-base font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-text-muted">{description}</p>
      </div>
      <div className="flex max-w-[480px] flex-col gap-6">{children}</div>
    </section>
  )
}

export default function SettingsPage() {
  return (
    <DashboardLayout current="settings">
      <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
      <p className="mt-2 text-text-muted">
        This information appears on your public profile.
      </p>

      <form className="mt-8" noValidate>
        <Section
          title="Profile photo"
          description="Shown next to your articles and on your profile."
        >
          <div className="flex items-center gap-4">
            <Avatar name={currentUser.name} size="xl" />
            <div>
              <Button variant="secondary" size="sm">
                Change photo
              </Button>
              <p className="mt-2 text-sm text-text-subtle">
                JPG, PNG or WebP. Up to 2 MB.
              </p>
            </div>
          </div>
        </Section>

        <Section
          title="Public profile"
          description="Your name, address and a short introduction."
        >
          <FormField id="full-name" label="Full name">
            {(field) => (
              <Input
                {...field}
                defaultValue={currentUser.name}
                autoComplete="name"
              />
            )}
          </FormField>
          <FormField
            id="username"
            label="Username"
            hint="Your profile lives at /u/ followed by your username. Changing it changes that link."
          >
            {(field) => (
              <Input
                {...field}
                defaultValue={currentUser.username}
                autoComplete="username"
              />
            )}
          </FormField>
          <FormField
            id="bio"
            label="Bio"
            hint={
              <span className="flex justify-between gap-4">
                <span>A short introduction for your profile.</span>
                <span className="tabular-nums">
                  {currentUser.bio.length} / 300
                </span>
              </span>
            }
          >
            {(field) => (
              <Textarea {...field} rows={4} defaultValue={currentUser.bio} />
            )}
          </FormField>
          <FormField id="website" label="Website" optional>
            {(field) => (
              <Input
                {...field}
                type="url"
                defaultValue={`https://${currentUser.website}`}
              />
            )}
          </FormField>
        </Section>

        <div className="flex flex-wrap items-center gap-4 border-t border-border pt-8">
          <Button size="lg">Save changes</Button>
          <p role="status" className="text-sm text-text-subtle">
            No unsaved changes
          </p>
        </div>
      </form>
    </DashboardLayout>
  )
}
