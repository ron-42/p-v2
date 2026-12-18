import { InternalLink } from '../Link'

/** 404: the missing page written up as a short incident. */
export function IncidentNote({ path }: { path: string }) {
  return (
    <div className="text-muted space-y-1 font-mono text-xs leading-5">
      <h1 className="text-fg grid grid-cols-[10ch_1fr]">
        <span className="text-viz-rose">INCIDENT</span>
        <span>404 · route not found</span>
      </h1>
      <dl className="grid grid-cols-[10ch_1fr] gap-y-1">
        <dt>path</dt>
        <dd className="break-all">{path}</dd>
        {/* Lost in Space. */}
        <dt>status</dt>
        <dd>lost in space (danger, will robinson)</dd>
        <dt>cause</dt>
        <dd>link points to a page that doesn&apos;t exist</dd>
        {/* Fight Club. */}
        <dt>rule #1</dt>
        <dd>you do not talk about this page</dd>
        <dt>fix</dt>
        <dd>
          <InternalLink to="/" className="text-fg">
            ← go home
          </InternalLink>
        </dd>
      </dl>
    </div>
  )
}
