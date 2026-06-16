import { useSeo } from '../hooks/useSeo'
import { InternalLink } from '../components/Link'

export default function NotFound() {
  useSeo({ title: 'Not found' })
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Not found</h1>
      <p className="text-muted">That page doesn&apos;t exist.</p>
      <InternalLink to="/" className="text-fg">
        ← Back home
      </InternalLink>
    </div>
  )
}
