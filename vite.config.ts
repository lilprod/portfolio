import { existsSync, readFileSync, readdirSync, statSync, writeFileSync, mkdirSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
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

/** Largeur et hauteur d'une image WebP ou PNG, lues dans son en-tête */
function imageSize(file: string): [number, number] | null {
  const b = readFileSync(file)
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
    const chunk = b.toString('ascii', 12, 16)
    if (chunk === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)]
    if (chunk === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]
    if (chunk === 'VP8L') {
      const [b0, b1, b2, b3] = [b[21]!, b[22]!, b[23]!, b[24]!]
      return [1 + (((b1 & 0x3f) << 8) | b0), 1 + (((b3 & 0x0f) << 10) | (b2 << 2) | ((b1 & 0xc0) >> 6))]
    }
  }
  if (b.readUInt32BE(0) === 0x89504e47) return [b.readUInt32BE(16), b.readUInt32BE(20)]
  return null
}

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name)
    return statSync(full).isDirectory() ? walk(full) : [full]
  })
}

/**
 * Module virtuel « virtual:image-sizes » : dimensions de chaque capture de public/projects,
 * pour réserver la place des images avant leur chargement (pas de saut de mise en page).
 */
function imageSizes(): Plugin {
  const id = 'virtual:image-sizes'
  const resolved = '\0' + id
  return {
    name: 'image-sizes',
    resolveId: (source) => (source === id ? resolved : undefined),
    load(source) {
      if (source !== resolved) return
      const root = join(process.cwd(), 'public')
      const sizes: Record<string, [number, number]> = {}
      for (const file of walk(join(root, 'projects'))) {
        if (!/\.(webp|png)$/.test(file)) continue
        const size = imageSize(file)
        if (size) sizes['/' + relative(root, file).split(sep).join('/')] = size
      }
      return `export default ${JSON.stringify(sizes)}`
    },
  }
}

const escapeHtml = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * Une page HTML par projet (dist/projects/<slug>.html), copie de index.html avec son titre,
 * sa description et son image de partage : LinkedIn, WhatsApp ou Facebook ne lisent pas le
 * JavaScript, ils voient ainsi le bon aperçu. Le site React prend ensuite le relais normalement.
 */
function projectPages(): Plugin {
  let outDir = 'dist'
  return {
    name: 'project-pages',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    closeBundle() {
      const base = profile.siteUrl.replace(/\/$/, '')
      const html = readFileSync(join(outDir, 'index.html'), 'utf8')
      mkdirSync(join(outDir, 'projects'), { recursive: true })
      for (const p of projects) {
        const url = `${base}/projects/${p.slug}`
        const og = existsSync(join('public', 'og', `${p.slug}.jpg`)) ? `/og/${p.slug}.jpg` : '/og-image.png?v=2'
        const title = escapeHtml(`${p.title.fr} — ${profile.name}`)
        const desc = escapeHtml(p.summary.fr)
        const page = html
          .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
          .replace(/(<meta name="description" content=")[^"]*/, `$1${desc}`)
          .replace(/(<meta property="og:title" content=")[^"]*/, `$1${title}`)
          .replace(/(<meta property="og:description" content=")[^"]*/, `$1${desc}`)
          .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
          .replace(/(<meta property="og:image" content=")[^"]*/, `$1${base}${og}`)
          .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
          .replace('<meta property="og:type" content="website" />', '<meta property="og:type" content="article" />')
        writeFileSync(join(outDir, 'projects', `${p.slug}.html`), page)
      }
      // Netlify : chaque projet sert sa page, avant la règle générale de l'application (/* → index.html).
      // public/projects/<slug>/ contient déjà les captures : la réécriture explicite évite toute ambiguïté.
      const redirects = join(outDir, '_redirects')
      const rules = projects.map((p) => `/projects/${p.slug}  /projects/${p.slug}.html  200!`).join('\n')
      writeFileSync(redirects, `${rules}\n${existsSync(redirects) ? readFileSync(redirects, 'utf8') : ''}`)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoFiles(), imageSizes(), projectPages()],
  build: {
    rollupOptions: {
      output: {
        // Bibliothèques à part : téléchargées en parallèle et gardées en cache d'une version du site à l'autre
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react'
          if (/node_modules\/(react-router|react-router-dom|cookie|set-cookie-parser)\//.test(id)) return 'router'
          if (/node_modules\/(framer-motion|motion-dom|motion-utils)\//.test(id)) return 'motion'
        },
      },
    },
  },
})
