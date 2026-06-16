import { useEffect } from 'react'

interface SeoOptions {
  title: string
  description?: string
}

function setMeta(selector: string, attr: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector)
  if (!el) {
    el = document.createElement('meta')
    const [, name] = selector.match(/\[(?:name|property)="(.+)"\]/) ?? []
    if (selector.includes('property')) el.setAttribute('property', name)
    else el.setAttribute('name', name)
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

const SITE = 'Ronak Bhalgami'

export function useSeo({ title, description }: SeoOptions) {
  useEffect(() => {
    const fullTitle = title === SITE ? title : `${title} · ${SITE}`
    document.title = fullTitle
    setMeta('meta[property="og:title"]', 'content', fullTitle)
    if (description) {
      setMeta('meta[name="description"]', 'content', description)
      setMeta('meta[property="og:description"]', 'content', description)
    }
  }, [title, description])
}
