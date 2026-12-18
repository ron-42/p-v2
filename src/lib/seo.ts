import { connect } from '../data/resume'
import { books, getBook, getWritingPost, photos, writingPosts } from './content'

/** Absolute site origin, set at build time (see vite.config.ts). */
export const SITE_URL = __SITE_URL__

const NAME = 'Ronak Bhalgami'

export interface Seo {
  title: string
  description: string
  /** Text for link previews (chat apps, social); defaults to `description`. */
  social?: string
  type: 'website' | 'profile' | 'article'
  /** Absolute URL, or undefined when SITE_URL is unknown. */
  canonical?: string
  noindex?: boolean
  jsonLd?: object
}

const normalize = (path: string) => path.replace(/\/+$/, '') || '/'

function describe(path: string): Seo | undefined {
  const url = SITE_URL ? SITE_URL + path : undefined
  const page = (title: string, description: string): Seo => ({
    title: `${title} · ${NAME}`,
    description,
    type: 'website',
    canonical: url,
  })

  switch (path) {
    case '/':
      return {
        title: `${NAME} · AI Engineer`,
        description:
          'Ronak Bhalgami is an AI engineer in Ahmedabad, India, who helped build OpsAI, an autonomous SRE agent, at Middleware.io. Agents, LLM evaluation, and RAG.',
        social:
          'AI, ML, and a fair bit of wandering. Mostly curious, occasionally lost.',
        type: 'profile',
        canonical: url,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          mainEntity: {
            '@type': 'Person',
            name: NAME,
            url,
            jobTitle: 'AI Engineer',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Ahmedabad',
              addressCountry: 'IN',
            },
            knowsAbout: [
              'AI agents',
              'LLM evaluation',
              'Retrieval-augmented generation',
              'Knowledge graphs',
              'Root cause analysis',
            ],
            sameAs: [
              connect.github,
              connect.linkedin,
              connect.scholar,
              connect.twitter,
            ],
          },
        },
      }
    case '/projects':
      return page(
        'Projects & Research',
        'Open source projects and research papers by Ronak Bhalgami: multi-agent root cause analysis, SimCSE from scratch, LLM token accounting, and quantum machine learning.'
      )
    case '/writing':
      return page('Writing', 'Notes and essays by Ronak Bhalgami.')
    case '/reading':
      return page(
        'Reading',
        'Books Ronak Bhalgami has read, with short notes on each.'
      )
    case '/gallery':
      return page('Gallery', 'A few photos by Ronak Bhalgami.')
  }

  const [, section, slug] = path.split('/')
  if (section === 'writing' && slug) {
    const post = getWritingPost(slug)
    if (!post) return
    return {
      ...page(post.title, post.summary),
      type: 'article',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.summary,
        datePublished: post.date ? new Date(post.date).toISOString() : undefined,
        url,
        author: { '@type': 'Person', name: NAME, url: SITE_URL || undefined },
      },
    }
  }
  if (section === 'reading' && slug) {
    const book = getBook(slug)
    if (!book) return
    return page(
      `${book.title}: notes`,
      `Ronak Bhalgami's notes on ${book.title} by ${book.author}.`
    )
  }
}

export function getSeo(pathname: string): Seo {
  return (
    describe(normalize(pathname)) ?? {
      title: `Not found · ${NAME}`,
      description: 'This page does not exist.',
      type: 'website',
      noindex: true,
    }
  )
}

/** Every indexable page; empty sections are left out, like in the nav. */
export const routes: string[] = [
  '/',
  '/projects',
  ...(writingPosts.length ? ['/writing'] : []),
  ...writingPosts.map((post) => `/writing/${post.slug}`),
  ...(books.length ? ['/reading'] : []),
  ...books.map((book) => `/reading/${book.slug}`),
  ...(photos.length ? ['/gallery'] : []),
]
