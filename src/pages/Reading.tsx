import { FortyPercent } from '../components/visuals/FortyPercent'
import { InternalLink } from '../components/Link'
import { books } from '../lib/content'

function excerpt(body: string, len = 160): string {
  const text = body
    .replace(/[#>*_`~-]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  return text.length > len ? text.slice(0, len).trimEnd() + '…' : text
}

export default function Reading() {
  return (
    <div>
      <header className="mb-8 space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Reading</h1>
        <p className="text-muted">Books I&apos;ve read, with short notes.</p>
      </header>

      {books.length === 0 ? (
        <p className="text-muted">No books listed yet.</p>
      ) : (
        <ul className="space-y-8">
          {books.map((book) => (
            <li key={book.slug}>
              <InternalLink
                to={`/reading/${book.slug}`}
                className="group flex gap-4 no-underline"
              >
                {book.cover ? (
                  <img
                    src={book.cover}
                    alt={`Cover of ${book.title}`}
                    loading="lazy"
                    className="border-border h-[84px] w-14 shrink-0 rounded border object-cover"
                  />
                ) : (
                  <div className="border-border bg-border/30 h-[84px] w-14 shrink-0 rounded border" />
                )}
                <div className="space-y-1">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-fg font-medium decoration-1 underline-offset-[3px] group-hover:underline">
                      {book.title}
                    </span>
                    {book.author && (
                      <span className="text-muted text-sm">{book.author}</span>
                    )}
                    {book.rating != null && (
                      <span className="text-muted text-sm">
                        {'★'.repeat(book.rating)}
                        <span className="opacity-40">
                          {'★'.repeat(Math.max(0, 5 - book.rating))}
                        </span>
                      </span>
                    )}
                  </div>
                  <p className="text-muted text-sm leading-relaxed">
                    {excerpt(book.body)}
                  </p>
                </div>
              </InternalLink>
            </li>
          ))}
        </ul>
      )}

      <FortyPercent />
    </div>
  )
}
