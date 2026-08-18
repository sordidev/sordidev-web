import type { Plugin } from 'vite'
import portfolio from '../src/data/portfolio.json' with { type: 'json' }

const { seo, personal, settings, social, ui } = portfolio

function escape(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function absolute(path: string) {
  return new URL(path, seo.siteUrl).toString()
}

function structuredData() {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: personal.name,
    jobTitle: personal.role,
    description: seo.description,
    url: seo.siteUrl,
    email: `mailto:${personal.email}`,
    address: personal.location,
    sameAs: social.filter((link) => link.external && link.url.startsWith('http')).map((link) => link.url),
  })
}

function tags() {
  return [
    `<title>${escape(seo.title)}</title>`,
    `<meta name="description" content="${escape(seo.description)}" />`,
    `<meta name="keywords" content="${escape(seo.keywords.join(', '))}" />`,
    `<meta name="author" content="${escape(personal.name)}" />`,
    `<meta name="robots" content="index, follow" />`,
    `<meta name="color-scheme" content="light dark" />`,
    `<meta name="theme-color" content="${seo.themeColor.light}" media="(prefers-color-scheme: light)" />`,
    `<meta name="theme-color" content="${seo.themeColor.dark}" media="(prefers-color-scheme: dark)" />`,
    `<link rel="canonical" href="${seo.siteUrl}" />`,
    `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />`,
    `<link rel="apple-touch-icon" href="/apple-touch-icon.png" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escape(seo.shortTitle)}" />`,
    `<meta property="og:locale" content="${seo.locale}" />`,
    `<meta property="og:url" content="${seo.siteUrl}" />`,
    `<meta property="og:title" content="${escape(seo.title)}" />`,
    `<meta property="og:description" content="${escape(seo.description)}" />`,
    `<meta property="og:image" content="${absolute(seo.ogImage)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:site" content="${escape(seo.twitterHandle)}" />`,
    `<meta name="twitter:title" content="${escape(seo.title)}" />`,
    `<meta name="twitter:description" content="${escape(seo.description)}" />`,
    `<meta name="twitter:image" content="${absolute(seo.ogImage)}" />`,
    `<script type="application/ld+json">${structuredData()}</script>`,
  ].join('\n    ')
}

function sitemap() {
  const today = new Date().toISOString().slice(0, 10)
  const urls = [seo.siteUrl, ...ui.nav.filter((item) => item.id !== 'home').map((item) => `${seo.siteUrl}/#${item.id}`)]

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url>\n    <loc>${url}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`).join('\n')}
</urlset>
`
}

function robots() {
  return `User-agent: *\nAllow: /\n\nSitemap: ${seo.siteUrl}/sitemap.xml\n`
}

export function seoPlugin(): Plugin {
  return {
    name: 'portfolio-seo',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html
          .replace('<html lang="pt-BR">', `<html lang="${seo.language}">`)
          .replace('<!--seo-->', tags())
          .replace('__THEME_KEY__', settings.theme.storageKey)
          .replace('__THEME_DEFAULT__', settings.theme.default)
      },
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap() })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots() })
    },
  }
}
