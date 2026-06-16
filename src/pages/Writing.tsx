import { useSeo } from '../hooks/useSeo'
import { InternalLink } from '../components/Link'
import { writingPosts } from '../lib/content'
import { formatDate } from '../lib/format'

export default function Writing() {
  useSeo({
    title: 'Writing',
    description: 'Notes and essays by Ronak Bhalgami.',
  })

  return (
    <div>
      <h1 className="mb-8 text-2xl font-semibold tracking-tight">Writing</h1>

      {writingPosts.length === 0 ? (
        <p className="text-muted">Nothing here yet. Check back soon.</p>
      ) : (
        <ul className="space-y-7">
          {writingPosts.map((post) => (
            <li key={post.slug}>
              <article className="space-y-1">
                <div className="flex flex-col gap-x-3 gap-y-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                  <InternalLink
                    to={`/writing/${post.slug}`}
                    className="text-fg font-medium"
                  >
                    {post.title}
                  </InternalLink>
                  <time className="text-muted shrink-0 text-sm">
                    {formatDate(post.date)}
                  </time>
                </div>
                {post.summary && (
                  <p className="text-muted text-sm leading-relaxed">
                    {post.summary}
                  </p>
                )}
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
