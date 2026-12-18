import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Canonical URLs, the sitemap and the share image need an absolute origin.
// Set SITE_URL to override; on Vercel the production domain is used.
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl = (
  process.env.SITE_URL ?? (vercelDomain ? `https://${vercelDomain}` : '')
).replace(/\/+$/, '')

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: { __SITE_URL__: JSON.stringify(siteUrl) },
})
