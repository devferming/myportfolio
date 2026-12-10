/**
 * Prerenderiza cada ruta (es y en) a HTML estático después de `vite build`,
 * con su <head> propio (título, descripción, canonical, hreflang, Open Graph),
 * y genera sitemap.xml. También escribe 404.html y en/404.html.
 *
 * Archivos de salida, pensados para Netlify (sirve /ruta desde ruta.html sin
 * redirigir a la versión con barra final):
 *   /                  -> dist/index.html
 *   /en                -> dist/en.html
 *   /caso/zoomcash     -> dist/caso/zoomcash.html
 *   /en/case/zoomcash  -> dist/en/case/zoomcash.html
 */
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const serverDir = join(root, 'dist-ssr')

const { render, headFor, PATHS, LANGS, SITE_URL } = await import(pathToFileURL(join(serverDir, 'entry-server.js')).href)
const template = await readFile(join(dist, 'index.html'), 'utf8')

// The case study is a lazy chunk: link its CSS (and preload its JS) in its own
// pages so the prerendered HTML is styled before the script runs.
const assets = await readdir(join(dist, 'assets'))
const caseAssets = assets
  .filter((f) => f.startsWith('CaseZoomCash-'))
  .map((f) => (f.endsWith('.css') ? `<link rel="stylesheet" crossorigin href="/assets/${f}">` : `<link rel="modulepreload" crossorigin href="/assets/${f}">`))
if (!caseAssets.some((l) => l.includes('.css'))) throw new Error('No se encontró el CSS del caso ZoomCash en dist/assets')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const between = (html, name, content) => {
  const re = new RegExp(`<!--${name}:start-->[\\s\\S]*?<!--${name}:end-->`)
  if (!re.test(html)) throw new Error(`Falta el marcador ${name} en index.html`)
  return html.replace(re, content.trim())
}

function page(url, body) {
  const h = headFor(url)
  const head = [
    `<title>${esc(h.title)}</title>`,
    `<meta name="description" content="${esc(h.description)}" />`,
    h.noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${h.canonical}" />`,
    ...h.alternates.map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`),
  ].join('\n  ')
  const og = [
    `<meta property="og:locale" content="${h.ogLocale}" />`,
    `<meta property="og:locale:alternate" content="${h.ogLocaleAlt}" />`,
    `<meta property="og:title" content="${esc(h.ogTitle)}" />`,
    `<meta property="og:description" content="${esc(h.ogDescription)}" />`,
    `<meta property="og:url" content="${h.canonical}" />`,
  ].join('\n  ')

  let html = template
    .replace(/<html lang="[^"]*"/, `<html lang="${h.lang}"`)
    .replace('<!--app-html-->', body)
  html = between(html, 'app-head', head)
  html = between(html, 'app-og', og)
  // The hero photo is only on the home page.
  if (!Object.values(PATHS.home).includes(url)) html = html.replace(/\s*<link rel="preload" as="image" href="\/img\/hero-dark\.webp"[^>]*>/, '')
  if (Object.values(PATHS.zoomcash).includes(url)) html = html.replace('</head>', `  ${caseAssets.join('\n  ')}\n</head>`)
  return html
}

const out = (url) => (url === '/' ? 'index.html' : `${url.slice(1)}.html`)

const urls = Object.values(PATHS).flatMap((p) => LANGS.map((l) => p[l]))
for (const url of urls) {
  const file = join(dist, out(url))
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, page(url, await render(url)))
  console.log(`prerender  ${url.padEnd(20)} -> dist/${out(url)}`)
}

// Páginas 404 por idioma (netlify.toml envía /en/* sin archivo a en/404.html).
await writeFile(join(dist, '404.html'), page('/404', await render('/404')))
await writeFile(join(dist, 'en/404.html'), page('/en/404', await render('/en/404')))
console.log('prerender  404                  -> dist/404.html, dist/en/404.html')

// sitemap.xml con alternativas por idioma
const today = new Date().toISOString().slice(0, 10)
const entries = Object.values(PATHS).flatMap((p) =>
  LANGS.map((l) => {
    const alts = [...LANGS.map((a) => [a, p[a]]), ['x-default', p.es]]
      .map(([hl, path]) => `    <xhtml:link rel="alternate" hreflang="${hl}" href="${SITE_URL}${path}" />`)
      .join('\n')
    return `  <url>\n    <loc>${SITE_URL}${p[l]}</loc>\n    <lastmod>${today}</lastmod>\n${alts}\n  </url>`
  }),
)
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`,
)
console.log(`sitemap    ${urls.length} URLs          -> dist/sitemap.xml`)

await rm(serverDir, { recursive: true, force: true })
