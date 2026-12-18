import { lazy, useState, type ComponentType } from 'react'

/**
 * Like React.lazy, with a `preload`. Once preloaded, the page renders at once:
 * React.lazy would still show the loader for a moment on its first render.
 */
export function lazyPage(load: () => Promise<{ default: ComponentType }>) {
  let Loaded: ComponentType | undefined
  const loadOnce = async () => {
    const module = await load()
    Loaded = module.default
    return module
  }
  const Lazy = lazy(loadOnce)

  function Page() {
    // Fixed per mount, so a preload finishing doesn't remount the page.
    const [Component] = useState(() => Loaded ?? Lazy)
    return <Component />
  }
  // A failed preload is fine: the page loads again when it is opened.
  const preload = () => void loadOnce().catch(() => {})

  return { Page, preload }
}
