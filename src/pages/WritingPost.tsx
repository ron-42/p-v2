import { useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { useSeo } from '../hooks/useSeo'
import { InternalLink } from '../components/Link'
import { getWritingPost } from '../lib/content'
import { formatDate } from '../lib/format'
import NotFound from './NotFound'

export default function WritingPost() {
  const { slug } = useParams<{ slug: string }>()
  const post = slug ? getWritingPost(slug) : undefined

  useSeo({
    title: post ? post.title : 'Writing',
    description: post?.summary,
  })

  if (!post) return <NotFound />

  return (
    <article>
      <div className="mb-8">
        <InternalLink to="/writing" className="text-muted text-sm">
          ← Writing
        </InternalLink>
      </div>

      <header className="mb-8 space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">{post.title}</h1>
        <div className="text-muted flex flex-wrap items-center gap-x-3 text-sm">
          <time>{formatDate(post.date)}</time>
          {post.tags.length > 0 && <span>·</span>}
          {post.tags.map((tag) => (
            <span key={tag}>#{tag}</span>
          ))}
        </div>
      </header>

      <div className="prose-min">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.body}</ReactMarkdown>
      </div>
    </article>
  )
}
