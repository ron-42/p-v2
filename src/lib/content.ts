import fm from 'front-matter'

export interface WritingPost {
  slug: string
  title: string
  date: string
  summary: string
  tags: string[]
  body: string
}

export interface Book {
  slug: string
  title: string
  author: string
  cover?: string
  dateRead?: string
  rating?: number
  body: string
}

export interface Photo {
  src: string
  /** Small square version for the grid; falls back to `src`. */
  thumb: string
  name: string
  caption?: string
}

function slugFromPath(path: string): string {
  const file = path.split('/').pop() ?? path
  return file.replace(/\.md$/, '')
}

// --- Writing ---------------------------------------------------------------

interface WritingFrontmatter {
  title?: string
  date?: string
  summary?: string
  tags?: string[]
}

const writingFiles = import.meta.glob('/src/content/writing/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

export const writingPosts: WritingPost[] = Object.entries(writingFiles)
  .map(([path, raw]) => {
    const { attributes, body } = fm<WritingFrontmatter>(raw)
    return {
      slug: slugFromPath(path),
      title: attributes.title ?? slugFromPath(path),
      date: attributes.date ?? '',
      summary: attributes.summary ?? '',
      tags: attributes.tags ?? [],
      body,
    }
  })
  .sort((a, b) => (a.date < b.date ? 1 : -1))

export function getWritingPost(slug: string): WritingPost | undefined {
  return writingPosts.find((p) => p.slug === slug)
}

// --- Books -----------------------------------------------------------------

interface BookFrontmatter {
  title?: string
  author?: string
  cover?: string
  dateRead?: string
  rating?: number
}

const bookFiles = import.meta.glob('/src/content/books/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

// Eagerly resolve book cover images so paths in frontmatter map to built URLs.
const bookCovers = import.meta.glob(
  '/src/assets/books/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, import: 'default' }
) as Record<string, string>

function resolveCover(cover?: string): string | undefined {
  if (!cover) return undefined
  // Match by basename so frontmatter can use a bare filename or a full path.
  const basename = cover.split('/').pop()
  const match = Object.keys(bookCovers).find((p) => p.endsWith('/' + basename))
  return match ? bookCovers[match] : undefined
}

export const books: Book[] = Object.entries(bookFiles)
  .map(([path, raw]) => {
    const { attributes, body } = fm<BookFrontmatter>(raw)
    return {
      slug: slugFromPath(path),
      title: attributes.title ?? slugFromPath(path),
      author: attributes.author ?? '',
      cover: resolveCover(attributes.cover),
      dateRead: attributes.dateRead,
      rating: attributes.rating,
      body,
    }
  })
  .sort((a, b) => {
    if (a.dateRead && b.dateRead) return a.dateRead < b.dateRead ? 1 : -1
    return a.title.localeCompare(b.title)
  })

export function getBook(slug: string): Book | undefined {
  return books.find((b) => b.slug === slug)
}

// --- Photos ----------------------------------------------------------------

import { captions } from '../content/photos/captions'

const photoFiles = import.meta.glob(
  '/src/assets/photos/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, import: 'default' }
) as Record<string, string>

const thumbFiles = import.meta.glob('/src/assets/photos/thumbs/*.webp', {
  eager: true,
  import: 'default',
}) as Record<string, string>

const captionOrder = Object.keys(captions)
const position = (name: string) => {
  const i = captionOrder.indexOf(name)
  return i === -1 ? captionOrder.length : i
}

export const photos: Photo[] = Object.entries(photoFiles)
  .map(([path, src]) => {
    const name = path.split('/').pop() ?? path
    const base = name.replace(/\.\w+$/, '')
    const thumb = thumbFiles[`/src/assets/photos/thumbs/${base}.webp`] ?? src
    return { src, thumb, name, caption: captions[name] }
  })
  .sort(
    (a, b) =>
      position(a.name) - position(b.name) || a.name.localeCompare(b.name)
  )
