// Runs after the client and SSR builds: writes one HTML file per route, plus
// 404.html, robots.txt and sitemap.xml, into dist/.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'

const root = new URL('../', import.meta.url)
const dist = new URL('dist/', root)
const { getSeo, render, routes, SITE_URL } = await import(
  new URL('dist-ssr/entry-server.js', root)
)

const escape = (s) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

function head(seo) {
  const meta = (key, name, value) =>
    value && `<meta ${key}="${name}" content="${escape(value)}" />`
  return [
    `<title>${escape(seo.title)}</title>`,
    meta('name', 'description', seo.description),
    meta('name', 'robots', seo.noindex && 'noindex'),
    seo.canonical && `<link rel="canonical" href="${escape(seo.canonical)}" />`,
    meta('property', 'og:type', seo.type),
    meta('property', 'og:site_name', 'Ronak Bhalgami'),
    meta('property', 'og:title', seo.title),
    meta('property', 'og:description', seo.social ?? seo.description),
    meta('property', 'og:url', seo.canonical),
    meta('property', 'og:image', SITE_URL && `${SITE_URL}/og-agent.png`),
    meta('property', 'og:image:width', SITE_URL && '1200'),
    meta('property', 'og:image:height', SITE_URL && '630'),
    meta('property', 'og:image:alt', SITE_URL && 'Ronak Bhalgami: AI/ML engineer, explorer, wanderer'),
    meta('name', 'twitter:card', SITE_URL ? 'summary_large_image' : 'summary'),
    meta('name', 'twitter:creator', '@Iamronakdotdev'),
    seo.jsonLd &&
      `<script type="application/ld+json">${JSON.stringify(seo.jsonLd).replaceAll('<', '\\u003c')}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ')
}

const template = await readFile(new URL('index.html', dist), 'utf8')
const seoBlock = /<!--seo-start-->[\s\S]*<!--seo-end-->/
const rootDiv = '<div id="root"></div>'
if (!seoBlock.test(template) || !template.includes(rootDiv)) {
  throw new Error('index.html is missing the seo block or the empty #root div')
}

async function write(path, file) {
  const body = await render(path)
  const html = template
    .replace(seoBlock, () => head(getSeo(path)))
    .replace(rootDiv, () => `<div id="root" data-path="${path}">${body}</div>`)
  const out = new URL(file, dist)
  await mkdir(dirname(out.pathname), { recursive: true })
  await writeFile(out, html)
}

for (const path of routes) {
  await write(path, path === '/' ? 'index.html' : `${path.slice(1)}.html`)
}
await write('/404', '404.html')

const robots = ['User-agent: *', 'Allow: /']
if (SITE_URL) {
  robots.push('', `Sitemap: ${SITE_URL}/sitemap.xml`)
  const urls = routes.map(
    (path) => `  <url><loc>${escape(SITE_URL + path)}</loc></url>`
  )
  await writeFile(
    new URL('sitemap.xml', dist),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`
  )
} else {
  console.warn(
    'SITE_URL is not set: skipping canonical URLs, sitemap.xml and the share image.'
  )
}
await writeFile(new URL('robots.txt', dist), robots.join('\n') + '\n')
await rm(new URL('dist-ssr/', root), { recursive: true })
console.log(`Prerendered ${routes.length} pages and 404.html`)
