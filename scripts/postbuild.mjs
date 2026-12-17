/**
 * Runs after `vite build`:
 *  1. Preloads the two latin fonts used above the fold (no late font swap).
 *  2. Writes dist/work/<slug>/index.html with that project's title, description,
 *     canonical and social tags, so link previews and crawlers see real metadata
 *     without server rendering. Vercel serves these files directly.
 *  3. Writes dist/404.html (noindex), sitemap.xml and robots.txt.
 * Everything comes from src/data — adding a project updates all of it.
 */
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { loadEnv } from 'vite'

const env = loadEnv(process.env.NODE_ENV === 'development' ? 'development' : 'production', process.cwd(), 'VITE_')
if (env.VITE_SITE_URL) process.env.VITE_SITE_URL = env.VITE_SITE_URL

const { site } = await import('../src/data/site.js')
const { projects } = await import('../src/data/projects.js')

const DIST = 'dist'
const url = site.url
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

if (url.includes('example.com')) {
  console.warn('\n⚠  VITE_SITE_URL is not set — canonical URLs and the sitemap use https://example.com.\n')
}

let html = await readFile(join(DIST, 'index.html'), 'utf8')

// 1. Font preloads
const assets = await readdir(join(DIST, 'assets'))
const preload = assets
  .filter((f) => /^(geist-latin-wght-normal|instrument-serif-latin-400-(normal|italic)).*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin>`)
  .join('\n    ')
html = html.replace('<link rel="icon"', `${preload}\n    <link rel="icon"`)
await writeFile(join(DIST, 'index.html'), html)

const withMeta = (base, { title, description, path, image = '/og.png', noindex = false }) => {
  const full = `${url}${path}`
  const img = image.startsWith('http') ? image : `${url}${image}`
  let out = base
    .replace(/<title data-seo>[^<]*<\/title>/, `<title data-seo>${esc(title)}</title>`)
    .replace(/(<meta data-seo name="description" content=")[^"]*"/, `$1${esc(description)}"`)
    .replace(/(<link data-seo rel="canonical" href=")[^"]*"/, `$1${full}"`)
    .replace(/(<meta data-seo property="og:title" content=")[^"]*"/, `$1${esc(title)}"`)
    .replace(/(<meta data-seo property="og:description" content=")[^"]*"/, `$1${esc(description)}"`)
    .replace(/(<meta data-seo property="og:url" content=")[^"]*"/, `$1${full}"`)
    .replace(/(<meta data-seo property="og:image" content=")[^"]*"/, `$1${img}"`)
    .replace(/(<meta data-seo name="twitter:title" content=")[^"]*"/, `$1${esc(title)}"`)
    .replace(/(<meta data-seo name="twitter:description" content=")[^"]*"/, `$1${esc(description)}"`)
    .replace(/(<meta data-seo name="twitter:image" content=")[^"]*"/, `$1${img}"`)
  if (noindex) out = out.replace('<meta charset="UTF-8" />', '<meta charset="UTF-8" />\n    <meta name="robots" content="noindex" />')
  return out
}

// 2. Case-study pages
for (const p of projects) {
  const dir = join(DIST, 'work', p.slug)
  await mkdir(dir, { recursive: true })
  await writeFile(
    join(dir, 'index.html'),
    withMeta(html, {
      title: `${p.title} — Case study | ${site.brand}, Web Developer`,
      description: p.shortDescription,
      path: `/work/${p.slug}`,
      image: p.coverImage?.src,
    }),
  )
}

// 3. 404, sitemap, robots
await writeFile(
  join(DIST, '404.html'),
  withMeta(html, { title: `Page not found | ${site.brand}, Web Developer`, description: 'This page doesn’t exist.', path: '/404', noindex: true }),
)

const today = new Date().toISOString().slice(0, 10)
const urls = [{ loc: `${url}/`, priority: '1.0' }, ...projects.map((p) => ({ loc: `${url}/work/${p.slug}`, priority: '0.8' }))]
await writeFile(
  join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${today}</lastmod><priority>${u.priority}</priority></url>`).join('\n')}
</urlset>
`,
)
await writeFile(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /404\n\nSitemap: ${url}/sitemap.xml\n`)

console.log(`postbuild: ${projects.length} case-study pages, 404.html, sitemap.xml (${urls.length} URLs), robots.txt → ${url}`)
