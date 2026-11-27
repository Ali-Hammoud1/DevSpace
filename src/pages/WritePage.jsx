import { EditorCanvas, EditorSettings } from '@/components/editor/EditorForm'
import EditorLayout from '@/components/layout/EditorLayout'
import Button from '@/components/ui/Button'

export default function WritePage() {
  return (
    <EditorLayout
      status="Draft · Saved"
      actions={
        <>
          <Button variant="secondary" size="sm">
            Save draft
          </Button>
          <Button size="sm">Publish</Button>
        </>
      }
      settings={<EditorSettings />}
    >
      <h1 className="sr-only">Write a new article</h1>
      <EditorCanvas />
    </EditorLayout>
  )
}
