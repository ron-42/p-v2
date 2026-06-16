import { useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { useSeo } from '../hooks/useSeo'
import { InternalLink } from '../components/Link'
import { getBook } from '../lib/content'
import { formatDate } from '../lib/format'
import NotFound from './NotFound'

export default function BookPost() {
  const { slug } = useParams<{ slug: string }>()
  const book = slug ? getBook(slug) : undefined

  useSeo({
    title: book ? book.title : 'Books',
    description: book ? `Notes on ${book.title} by ${book.author}` : undefined,
  })

  if (!book) return <NotFound />

  return (
    <article>
      <div className="mb-8">
        <InternalLink to="/books" className="text-muted text-sm">
          ← Books
        </InternalLink>
      </div>

      <header className="mb-8 flex gap-5">
        {book.cover && (
          <img
            src={book.cover}
            alt={`Cover of ${book.title}`}
            className="border-border h-[132px] w-[88px] shrink-0 rounded border object-cover"
          />
        )}
        <div className="space-y-1.5">
          <h1 className="text-2xl font-semibold tracking-tight">
            {book.title}
          </h1>
          {book.author && <p className="text-muted">{book.author}</p>}
          <div className="text-muted flex flex-wrap items-center gap-x-3 text-sm">
            {book.rating != null && (
              <span>
                {'★'.repeat(book.rating)}
                <span className="opacity-40">
                  {'★'.repeat(Math.max(0, 5 - book.rating))}
                </span>
              </span>
            )}
            {book.dateRead && <span>Read {formatDate(book.dateRead)}</span>}
          </div>
        </div>
      </header>

      <div className="prose-min">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{book.body}</ReactMarkdown>
      </div>
    </article>
  )
}
