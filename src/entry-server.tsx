/* eslint-disable react-refresh/only-export-components -- build-time only, never hot-reloaded */
import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import { ThemeProvider } from './hooks/useTheme'

export { getSeo, routes, SITE_URL } from './lib/seo'

/** Renders one route to HTML at build time (see scripts/prerender.mjs). */
export async function render(path: string): Promise<string> {
  const { prelude } = await prerender(
    <StrictMode>
      <ThemeProvider>
        <StaticRouter location={path}>
          <App />
        </StaticRouter>
      </ThemeProvider>
    </StrictMode>,
    // Keep lazy routes inline instead of in a hidden block revealed by script.
    { progressiveChunkSize: Infinity }
  )
  return new Response(prelude).text()
}
