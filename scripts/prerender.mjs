// Turns every page into its own HTML file, so the site works on any static host and loads without waiting for scripts.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const { fullTitle, notFound, pages, render } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href)
const template = readFileSync(path.join(dist, 'index.html'), 'utf8')
const site = (process.env.SITE_URL ?? process.env.URL ?? '').replace(/\/$/, '') // Netlify sets URL by itself
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

for (const page of [...pages, notFound]) {
  const title = esc(fullTitle(page.path))
  const text = esc(page.description)
  const head = [
    `<title>${title}</title>`, `<meta name="description" content="${text}" />`,
    `<meta property="og:title" content="${title}" />`, `<meta property="og:description" content="${text}" />`,
    '<meta property="og:type" content="website" />', '<meta name="twitter:card" content="summary_large_image" />',
    page === notFound ? '<meta name="robots" content="noindex" />' : '',
    site && page !== notFound ? `<link rel="canonical" href="${site}${page.path}" />` : '',
    site ? `<meta property="og:image" content="${site}/social.png" />` : '',
  ].filter(Boolean).join('\n    ')
  const html = template.replace(/<title>.*?<\/title>/, () => head).replace('<div id="root"></div>', () => `<div id="root">${render(page.path)}</div>`)
  const file = page === notFound ? '404.html' : path.join(page.path, 'index.html')
  mkdirSync(path.dirname(path.join(dist, file)), { recursive: true })
  writeFileSync(path.join(dist, file), html)
}
if (site) {
  writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${site}${p.path}</loc></url>`).join('\n')}\n</urlset>\n`)
}
rmSync('dist-ssr', { recursive: true })
console.log(`Prerendered ${pages.length + 1} pages`)
