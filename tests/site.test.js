import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { chromium } from 'playwright'
import { preview } from 'vite'
import { prepareDraft } from '../src/data/enquiry.js'
import { fields, siteConfig } from '../src/data/siteConfig.js'
import { products } from '../src/data/products.js'

let server, browser, url
const errors = []
before(async () => {
  server = await preview({ preview: { host: '127.0.0.1', port: 4189 } })
  url = server.resolvedUrls.local[0]
  browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' })
})
after(async () => {
  await browser?.close()
  await server?.close()
  assert.deepEqual(errors, [])
})
async function page(width, height = 900) {
  const p = await browser.newPage({ viewport: { width, height } })
  p.setDefaultTimeout(6500)
  p.on('console', (m) => {
    if (['warning', 'error'].includes(m.type())) errors.push(m.text())
  })
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url())
  })
  return p
}
async function ready(p, path) {
  await p.goto(url + path)
  await p.waitForSelector('h1')
  await p.evaluate(() => document.fonts.ready)
}

test('Email and WhatsApp drafts carry the same ten values without sending', () => {
  const values = new URLSearchParams(fields.map(([key]) => [key, 'Trade & Stone + #' + key]))
  values.set('phone', '+1 555 010 4444')
  values.set('email', 'buyer@example.org')
  const mail = new URL(prepareDraft(values, true).url)
  const chat = new URL(prepareDraft(values, false).url)
  assert.equal(mail.protocol, 'mailto:')
  assert.equal(mail.pathname, siteConfig.email)
  assert.equal(chat.pathname, '/' + siteConfig.whatsapp)
  assert.equal(mail.searchParams.get('body'), chat.searchParams.get('text'))
  for (const value of values.values()) assert.ok(mail.searchParams.get('body').includes(value))
})

test('Each catalog image resolves and decodes locally', async () => {
  const p = await page(1024)
  await ready(p, 'products')
  assert.equal(new Set(products.map((s) => s.slug)).size, products.length)
  const paths = products.filter((s) => s.image).map((s) => s.image)
  for (const path of paths) assert.ok(existsSync('dist' + path), path)
  await p.evaluate(async (paths) => {
    for (const src of paths) {
      const img = new Image()
      img.src = src
      await img.decode()
    }
  }, paths)
  await p.close()
})
test('Slab, zoom, selected card and enquiry stay in sync across rapid changes', async () => {
  const p = await page(1440)
  await ready(p, 'products')
  await p.waitForFunction(() => document.querySelector('.factory').naturalWidth > 0)
  const selected = p.locator('.tiles button[aria-pressed=true]')
  const slab = p.locator('.slab')
  const choose = (name) => p.getByRole('button', { name: name + ', Granite' }).click()
  await choose('Black Galaxy')
  await choose('Black Pearl')
  assert.equal(await selected.count(), 1)
  assert.equal(await selected.locator('strong').innerText(), 'Black Pearl')
  assert.equal(await p.locator('.spec h2').textContent(), 'Black Pearl')
  const surface = await selected.locator('img').getAttribute('src')
  assert.equal(await slab.locator('img').getAttribute('src'), surface)
  const message = new URL(await p.locator('.spec a').getAttribute('href')).searchParams.get('text')
  assert.match(message, /Black Pearl \(Granite\)/)
  assert.deepEqual(
    await slab.evaluate((el) =>
      ['.slab-assembly', '.slab-glow'].map(
        (s) => getComputedStyle(el.querySelector(s)).animationName,
      ),
    ),
    ['slab-arrive', 'rim-light'],
  )
  await slab.press('Enter')
  assert.equal(await p.locator('dialog img').getAttribute('src'), surface)
  assert.match(await p.locator('dialog').innerText(), /Texture preview/)
  await p.keyboard.press('Escape')
  assert.ok(await slab.evaluate((el) => el.matches(':focus-visible')))
  await p.emulateMedia({ reducedMotion: 'reduce' })
  await choose('Sira Grey')
  assert.equal(await slab.evaluate((el) => el.getAnimations({ subtree: true }).length), 0)
  assert.equal(
    await slab.locator('img').getAttribute('src'),
    await selected.locator('img').getAttribute('src'),
  )
  await p.close()
})
for (const [w, h] of [
  [1440, 900],
  [1024, 768],
  [768, 1024],
  [375, 812],
]) {
  test('Navigation, landmarks, responsive layout and sticky catalog at ' + w, async () => {
    const p = await page(w, h)
    for (const path of [
      '',
      'process/',
      'about',
      'certifications',
      'contact',
      'missing',
      'products',
    ]) {
      await ready(p, path)
      const state = await p.evaluate(() => [
        document.documentElement.scrollWidth,
        document.querySelectorAll('header,main,footer').length,
        document.querySelectorAll('img:not([alt]),video:not([poster]),video:not([playsinline])')
          .length,
        [...document.querySelectorAll('video')].every((v) => v.muted && v.loop),
        document.title.endsWith('SUJAVIX GLOBAL'),
      ])
      assert.deepEqual(state, [w, 3, 0, true, true], path)
    }
    await p.evaluate(() => scrollTo(0, 650))
    await p.waitForTimeout(150)
    const stage = await p.locator('.stage').boundingBox()
    assert.equal(stage.y, w < 1024 ? 68 : 80)
    assert.equal(stage.width, w < 1024 ? w : w / 2)
    assert.equal(stage.x, w < 1024 ? 0 : w / 2)
    assert.equal((await p.locator('.catalog').boundingBox()).x, 0)
    const filters = await p.locator('.filters').boundingBox()
    assert.ok(Math.abs(filters.y - (stage.y + (w < 1024 ? stage.height : 0))) < 2)
    await p.getByRole('button', { name: 'Marble', exact: true }).click()
    assert.ok(p.url().includes('category=Marble'))
    await p.locator('.tiles button').first().focus()
    await p.keyboard.press('ArrowRight')
    await p.keyboard.press('Space')
    assert.equal(await p.locator('.spec h2').innerText(), 'Bottochino')
    assert.equal(await p.locator('.spec-title .micro').textContent(), 'Marble')
    const slab = await p.locator('.slab').boundingBox()
    const enquiry = await p.locator('.spec a').boundingBox()
    assert.ok(slab.y >= stage.y && slab.height > 100 && slab.y + slab.height < enquiry.y)
    assert.ok(enquiry.y + enquiry.height <= stage.y + stage.height)
    if (w < 1024) {
      await p.locator('.mobile-info summary').click()
      assert.match(await p.locator('.mobile-info').innerText(), /Book-matched sets/)
    }
    assert.ok(
      decodeURIComponent(await p.locator('.spec a').getAttribute('href')).includes(
        'Bottochino (Marble)',
      ),
    )
    await p.locator('.expand').click()
    await p.getByLabel('Zoom in').click()
    await p.keyboard.press('Escape')
    await p.locator('.search input').fill('nonexistent')
    await p.getByText('Reset filters').click()
    await p.locator('.tiles button').first().waitFor()
    assert.equal(await p.locator('.tiles button').count(), products.length)
    await p.locator('.search input').fill('Fossil Mint')
    await p.locator('.stage .mineral').waitFor()
    assert.equal(await p.locator('.stage .mineral').count(), 1)
    if (w < 1024) {
      await p.locator('.menu').click()
      await p.keyboard.press('Escape')
      await p.locator('.menu').click()
      await p.locator('dialog a[href="/contact"]').click()
      await p.waitForSelector('form')
      assert.equal(await p.locator('dialog').count(), 0)
    }
    await p.close()
  })
}
test('Only one video plays across chapters, documentary, mosaic and dialogs', async () => {
  const p = await page(1440)
  await p.addInitScript(() => {
    window.overlap = false
    document.addEventListener(
      'play',
      () => {
        if ([...document.querySelectorAll('video')].filter((v) => !v.paused).length > 1)
          window.overlap = true
      },
      true,
    )
  })
  await ready(p, '')
  const plays = async (selector) =>
    p.waitForFunction((selector) => {
      const el = document.querySelector(selector)
      return el && !el.paused && el.currentTime > 0
    }, selector)
  await plays('.scene.show video')
  await p.waitForSelector('.chapter:nth-child(2)[aria-pressed=true]', { timeout: 12000 })
  await p.locator('.chapter').nth(2).click()
  await plays('.hero .show video')
  await p.locator('.watch').click()
  await plays('dialog video')
  await p.keyboard.press('Escape')
  await p.getByLabel('Pause chapters').click()
  await p.waitForFunction(() => [...document.querySelectorAll('video')].every((v) => v.paused))
  await p
    .locator('.story article')
    .nth(2)
    .evaluate((el) => el.scrollIntoView({ block: 'center' }))
  await plays('.pinned .scene:nth-child(3) video')
  await p.locator('.mosaic button').first().hover()
  await plays('.mosaic video')
  await p.locator('.mosaic button').first().click()
  await plays('dialog video')
  await p.mouse.click(15, 15)
  await p.locator('footer').evaluate((el) => el.scrollIntoView())
  await p.waitForFunction(() => [...document.querySelectorAll('video')].every((v) => v.paused))
  assert.equal(await p.evaluate(() => window.overlap), false)
  await p.close()
})

test('Damaged swatches and video files retain working visual fallbacks', async () => {
  const p = await page(1440)
  await p.route('**/granite-sira-grey.jpg', (r) =>
    r.fulfill({ status: 200, contentType: 'image/jpeg', body: 'corrupt' }),
  )
  await p.route('**/quarry.mp4', (r) =>
    r.fulfill({ status: 200, contentType: 'video/mp4', body: 'corrupt' }),
  )
  await ready(p, 'products')
  await p.waitForSelector('.stage .mineral')
  await ready(p, '')
  await p.waitForSelector('.hero .still')
  assert.ok(await p.locator('.hero .still').evaluate((img) => img.naturalWidth > 0))
  await p.locator('.chapter').nth(1).click()
  await p.waitForFunction(() => !document.querySelector('.hero .show video').paused)
  await p.close()
})

test('Reduced motion, process controls, pending records, FAQs and local draft handoff', async () => {
  const p = await page(375, 812)
  await p.emulateMedia({ reducedMotion: 'reduce' })
  await ready(p, '')
  await p.locator('.chapter').nth(1).click()
  assert.equal(await p.evaluate(() => document.getAnimations().length), 0)
  assert.ok(await p.evaluate(() => [...document.querySelectorAll('video')].every((v) => v.paused)))
  await ready(p, 'process')
  await p.getByRole('button', { name: 'Honed', exact: true }).click()
  assert.match(await p.locator('.guide p').innerText(), /smooth/)
  await ready(p, 'certifications')
  await p.getByText('View Document').first().click()
  assert.match(await p.locator('dialog').innerText(), /Pending Client PDF/)
  await p.keyboard.press('Escape')
  await ready(p, 'contact')
  await p.locator('.faq button').first().click()
  assert.equal(await p.locator('.faq p').count(), 1)
  const submit = p.locator('button[value="whatsapp"]')
  await submit.click()
  assert.equal(await p.locator('form small').count(), 4)
  for (const [name, val] of Object.entries({
    name: 'Buyer',
    city: 'Test City',
    email: 'demo@example.com',
    message: 'Slabs & tiles',
  }))
    await p.locator('[name=' + name + ']').fill(val)
  await p.locator('select').selectOption('Granite')
  await p.evaluate(() => {
    window.open = (href) => (window.draft = href)
  })
  await submit.click()
  const link = new URL(await p.evaluate(() => window.draft))
  assert.equal(link.hostname, 'wa.me')
  assert.match(link.searchParams.get('text'), /Project Message: Slabs & tiles/)
  await p.close()
})
