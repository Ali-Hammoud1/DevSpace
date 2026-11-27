// Static dialog built on the native Popover API: opens from any element with
// `popoverTarget={id}`, closes with Esc or a `popoverTargetAction="hide"`
// button, and returns focus to the trigger.
export default function Modal({ id, title, description, children }) {
  return (
    <div
      id={id}
      popover="auto"
      role="alertdialog"
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-desc`}
      className="modal m-auto w-[calc(100%-32px)] max-w-md rounded-lg border border-border-strong bg-surface-raised p-6 text-text"
    >
      <h2 id={`${id}-title`} className="text-lg font-semibold">
        {title}
      </h2>
      <p id={`${id}-desc`} className="mt-2 text-text-muted">
        {description}
      </p>
      <div className="mt-6 flex justify-end gap-3">{children}</div>
    </div>
  )
}
