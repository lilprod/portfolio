import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { profile } from './src/data/profile'
import { projects } from './src/data/projects'

/** Génère sitemap.xml et robots.txt au build depuis profile.siteUrl et projects.ts */
function seoFiles(): Plugin {
  const base = profile.siteUrl.replace(/\/$/, '')
  const paths = ['/', ...projects.map((p) => `/projects/${p.slug}`)]
  const sitemap =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    paths.map((p) => `  <url><loc>${base}${p}</loc></url>`).join('\n') +
    `\n</urlset>\n`
  const robots = `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`

  return {
    name: 'seo-files',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = (req as { url?: string }).url
        if (url === '/sitemap.xml') {
          res.setHeader('Content-Type', 'application/xml')
          res.end(sitemap)
        } else if (url === '/robots.txt') {
          res.setHeader('Content-Type', 'text/plain')
          res.end(robots)
        } else next()
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoFiles()],
})
