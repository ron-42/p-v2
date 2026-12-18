import { useEffect } from 'react'
import { getSeo } from '../lib/seo'

function setTag(
  tag: 'meta' | 'link',
  key: string,
  name: string,
  valueAttr: string,
  value: string | undefined
) {
  let el = document.head.querySelector(`${tag}[${key}="${name}"]`)
  if (!value) {
    el?.remove()
    return
  }
  if (!el) {
    el = document.createElement(tag)
    el.setAttribute(key, name)
    document.head.appendChild(el)
  }
  el.setAttribute(valueAttr, value)
}

/** Keeps <head> in step with client-side navigation. See lib/seo.ts. */
export function useSeo(pathname: string) {
  useEffect(() => {
    const seo = getSeo(pathname)
    document.title = seo.title
    setTag('meta', 'name', 'description', 'content', seo.description)
    setTag('meta', 'name', 'robots', 'content', seo.noindex ? 'noindex' : undefined)
    setTag('meta', 'property', 'og:title', 'content', seo.title)
    setTag('meta', 'property', 'og:description', 'content', seo.social ?? seo.description)
    setTag('meta', 'property', 'og:type', 'content', seo.type)
    setTag('meta', 'property', 'og:url', 'content', seo.canonical)
    setTag('link', 'rel', 'canonical', 'href', seo.canonical)
  }, [pathname])
}
