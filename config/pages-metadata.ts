import { basename } from 'node:path'
import type { Plugin } from 'vite'
import { portfolio } from '../src/data/portfolio'

function publicBase(value: string) {
  let url: URL
  try {
    url = new URL(value)
  } catch {
    throw new Error('PORTFOLIO_SITE_URL deve conter uma URL HTTPS absoluta.')
  }
  if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash) {
    throw new Error('PORTFOLIO_SITE_URL aceita apenas uma URL HTTPS sem credenciais, consulta ou fragmento.')
  }
  if (!url.pathname.endsWith('/')) url.pathname += '/'
  return url
}

export function pagesMetadata(value?: string): Plugin {
  const site = value ? publicBase(value) : undefined

  return {
    name: 'portfolio-pages-metadata',
    apply: 'build',

    transformIndexHtml(_html, { filename }) {
      if (!site) return []
      return [
        ...(basename(filename) === 'index.html' ? [
          { tag: 'link', attrs: { rel: 'canonical', href: site.href } },
          { tag: 'meta', attrs: { property: 'og:url', content: site.href } },
        ] : []),
        { tag: 'meta', attrs: { property: 'og:image', content: new URL('compartilhamento.jpg', site).href } },
        { tag: 'meta', attrs: { property: 'og:image:type', content: 'image/jpeg' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: 'Escultura de papel marfim em camadas sobre fundo vinho.' } },
      ]
    },

    generateBundle() {
      if (!site) return
      const studies = portfolio.projects.filter(({ caseStudy }) => caseStudy).map(({ id }) => {
        const url = new URL('estudo.html', site)
        url.searchParams.set('projeto', id)
        return url.href
      })
      const entries = [site.href, ...studies]
        .map((url) => '  <url><loc>' + url.replaceAll('&', '&amp;') + '</loc></url>')
        .join('\n')

      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: '<?xml version="1.0" encoding="UTF-8"?>\n'
          + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
          + entries + '\n</urlset>\n',
      })
      if (site.pathname === '/') {
        this.emitFile({
          type: 'asset',
          fileName: 'robots.txt',
          source: 'User-agent: *\nAllow: /\n\nSitemap: ' + new URL('sitemap.xml', site).href + '\n',
        })
      }
    },
  }
}
