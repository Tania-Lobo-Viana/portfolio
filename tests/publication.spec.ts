import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import type { Page, Response } from '@playwright/test'
import { portfolio } from '../src/data/portfolio'

async function checkLocalLinks(page: Page, baseURL: string) {
  const base = new URL(baseURL)
  const source = new URL(page.url())
  const links = await page.locator('a[href]').evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute('href')!))
  const documents = new Map<string, Set<string>>()
  for (const href of new Set(links)) {
    const url = new URL(href, source)
    if (url.origin !== base.origin) continue
    expect(url.pathname.startsWith(base.pathname), href).toBe(true)
    if (url.pathname === source.pathname && url.search === source.search && url.hash) {
      expect(await page.evaluate((id) => Boolean(document.getElementById(id)), decodeURIComponent(url.hash.slice(1))), href).toBe(true)
    } else {
      // O fragmento pertence ao documento de destino. Ele é validado após o React montar a página.
      const id = decodeURIComponent(url.hash.slice(1))
      url.hash = ''
      const ids = documents.get(url.href) ?? new Set<string>()
      if (id) ids.add(id)
      documents.set(url.href, ids)
    }
  }
  if (!documents.size) return
  const destination = await page.context().newPage()
  try {
    for (const [url, ids] of documents) {
      if (!new URL(url).pathname.endsWith('/') && !new URL(url).pathname.endsWith('.html')) {
        expect((await page.request.get(url)).ok(), url).toBe(true)
        continue
      }
      const response = await destination.goto(url)
      expect(response?.ok(), url).toBe(true)
      await expect(destination.getByRole('heading', { level: 1 })).toBeVisible()
      await expect(destination.getByRole('heading', { name: 'Estudo de caso indisponível' })).toHaveCount(0)
      for (const id of ids) {
        expect(await destination.evaluate((target) => Boolean(document.getElementById(target)), id), url + '#' + id).toBe(true)
      }
    }
  } finally {
    await destination.close()
  }
}

test('carrega links, recursos locais e metadados de produção', async ({ page, baseURL }) => {
  const site = baseURL!
  const responses: Response[] = []
  const errors: string[] = []
  page.on('response', (response) => responses.push(response))
  page.on('requestfailed', (request) => errors.push(request.url()))
  page.on('pageerror', (error) => errors.push(error.message))

  await page.goto('./')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
  await expect(page.locator('#certificacoes h4')).toHaveCount(portfolio.certifications.length)
  const activityCount = portfolio.academicActivities.reduce((count, group) => count + group.entries.length, 0)
  await expect(page.locator('#atividades-academicas h4')).toHaveCount(activityCount)
  await expect(page.locator('meta[property="og:title"]')).toHaveCount(1)
  await page.evaluate(() => document.fonts.ready.then(() => undefined))
  await expect(page.locator('.hero-art img')).toHaveJSProperty('complete', true)
  expect(await page.locator('.hero-art img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)

  const contentTypes: Record<string, RegExp> = {
    document: /text\/html/i, stylesheet: /text\/css/i,
    script: /javascript/i, font: /font\//i, image: /image\//i,
  }
  for (const resourceType of ['stylesheet', 'script', 'font', 'image']) {
    expect(responses.some((response) => response.request().resourceType() === resourceType), resourceType).toBe(true)
  }
  for (const response of responses) {
    if (new URL(response.url()).origin !== new URL(site).origin) continue
    expect(response.url()).toContain(site)
    expect(response.status(), response.url()).toBeLessThan(400)
    const mime = contentTypes[response.request().resourceType()]
    if (mime) expect(response.headers()['content-type'], response.url()).toMatch(mime)
  }
  expect(errors).toEqual([])

  const icon = await page.locator('link[rel="icon"]').getAttribute('href')
  const iconResponse = await page.request.get(new URL(icon!, site).href)
  expect(iconResponse.ok()).toBe(true)
  expect(iconResponse.headers()['content-type']).toContain('image/png')

  const canonical = await page.locator('head').evaluate((head) => head.querySelector('link[rel="canonical"]')?.getAttribute('href'))
  const sitemap = await page.request.get(new URL('sitemap.xml', site).href)
  const robots = await page.request.get(new URL('robots.txt', site).href)
  if (canonical) {
    const absolute = new URL(canonical)
    expect(absolute.protocol).toBe('https:')
    expect(sitemap.ok()).toBe(true)
    expect(await sitemap.text()).toContain('<loc>' + absolute.href + '</loc>')
    for (const { id } of portfolio.projects.filter(({ caseStudy }) => caseStudy)) {
      expect(await sitemap.text()).toContain('estudo.html?projeto=' + encodeURIComponent(id))
    }
    if (absolute.pathname === '/') {
      expect(robots.ok()).toBe(true)
      expect(await robots.text()).toContain('Sitemap: ' + new URL('sitemap.xml', absolute).href)
    } else {
      expect(robots.status()).toBe(404)
    }
    const share = await page.locator('meta[property="og:image"]').getAttribute('content')
    expect(share).toBe(new URL('compartilhamento.jpg', absolute).href)
    const image = await page.request.get(new URL('compartilhamento.jpg', site).href)
    expect(image.ok()).toBe(true)
    expect(image.headers()['content-type']).toContain('image/jpeg')
  } else {
    expect(sitemap.status()).toBe(404)
    expect(robots.status()).toBe(404)
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(0)
  }
  await checkLocalLinks(page, site)

  for (const { id, title } of portfolio.projects.filter(({ caseStudy }) => caseStudy)) {
    await page.goto('./estudo.html?projeto=' + encodeURIComponent(id))
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible()
    await expect(page.locator('meta[property="og:description"]')).toHaveCount(1)
    await checkLocalLinks(page, site)
    await page.getByRole('link', { name: 'Voltar aos projetos' }).first().press('Enter')
    await expect(page.locator('#projeto-' + id)).toBeFocused()
  }
})

test('preserva navegação por teclado, responsividade e acessibilidade', async ({ page }) => {
  await page.goto('./')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Pular para o conteúdo' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()

  const firstStudy = portfolio.projects.find(({ caseStudy }) => caseStudy)
  const paths = firstStudy ? ['./', './estudo.html?projeto=' + encodeURIComponent(firstStudy.id)] : ['./']
  for (const path of paths) {
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 })
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), {
        message: 'Estouro horizontal em ' + path + ' com ' + width + ' px',
      }).toBe(true)
      if (width === 390 || width === 1440) {
        const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
        expect(audit.violations).toEqual([])
      }
    }
  }

  await page.goto('./')
  await page.setViewportSize({ width: 390, height: 844 })
  await page.getByRole('button', { name: 'Abrir menu' }).press('Enter')
  await expect(page.getByRole('button', { name: 'Fechar menu' })).toHaveAttribute('aria-expanded', 'true')
  await page.getByRole('navigation', { name: 'Navegação principal' }).getByRole('link').first().press('Escape')
  await expect(page.getByRole('button', { name: 'Abrir menu' })).toBeFocused()
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto')
})
