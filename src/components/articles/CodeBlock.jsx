import { CopyIcon } from '@/components/ui/Icons'

const TOKEN =
  /(\/\/.*$|\/\*[\s\S]*?\*\/|--.*$)|('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|`(?:[^`\\]|\\.)*`)|\b(const|let|var|function|return|if|else|for|while|new|await|async|import|from|export|default|class|true|false|null|undefined|SELECT|FROM|WHERE|CREATE|INDEX|ON|USING)\b/gm

// Presentation-only syntax tinting for static article samples.
function tint(code) {
  const nodes = []
  let last = 0
  for (const match of code.matchAll(TOKEN)) {
    if (match.index > last) nodes.push(code.slice(last, match.index))
    const [text, comment, string] = match
    const color = comment
      ? 'text-code-dim italic'
      : string
        ? 'text-code-string'
        : 'text-code-keyword'
    nodes.push(
      <span key={match.index} className={color}>
        {text}
      </span>,
    )
    last = match.index + text.length
  }
  nodes.push(code.slice(last))
  return nodes
}

// The Copy button is presentational for now. When it is wired up, announce the
// result through the polite live region below ("Copied").
export default function CodeBlock({ language, code }) {
  return (
    <figure className="code-block">
      <figcaption className="flex items-center justify-between border-b border-code-text/15 ps-4 text-xs text-code-dim">
        {language}
        <button
          type="button"
          aria-label={`Copy ${language} code`}
          className="inline-flex min-h-11 items-center gap-2 px-4 font-sans font-medium hover:text-code-text sm:min-h-9"
        >
          <CopyIcon size={14} />
          Copy
        </button>
      </figcaption>
      <span role="status" aria-live="polite" className="sr-only" />
      <pre tabIndex={0} aria-label={`${language} code sample`}>
        <code>{tint(code)}</code>
      </pre>
    </figure>
  )
}
