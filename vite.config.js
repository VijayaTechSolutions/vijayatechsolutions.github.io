import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

// Writes sitemap.xml and robots.txt using the site URL, so they never need hand-editing.
function seoFiles(siteUrl) {
  return {
    name: 'seo-files',
    apply: 'build',
    closeBundle() {
      const out = path.resolve('dist')
      const today = new Date().toISOString().slice(0, 10)
      fs.writeFileSync(
        path.join(out, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${siteUrl}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`
      )
      fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`)
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), 'VITE_'), ...Object.fromEntries(Object.entries(process.env).filter(([k]) => k.startsWith('VITE_'))) }
  const siteUrl = (env.VITE_SITE_URL || 'http://localhost:5173/').replace(/\/?$/, '/')
  return {
    base: env.VITE_BASE || '/',
    plugins: [react(), seoFiles(siteUrl)],
  }
})
