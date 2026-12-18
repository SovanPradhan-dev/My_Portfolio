// Visual check: screenshots of every section, light + dark, desktop + mobile.
import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const URL = process.env.CHECK_URL || 'http://localhost:4173/'
const SHOT = { timeout: 150000 }

mkdirSync('scripts/shots', { recursive: true })

const browser = await chromium.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
})

const errors = []

async function toSection(page, id) {
  await page.evaluate((sectionId) => {
    const el = document.getElementById(sectionId)
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY)
  }, id)
  await page.waitForTimeout(1500)
}

const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
page.on('console', (msg) => msg.type() === 'error' && errors.push(msg.text()))
page.on('pageerror', (err) => errors.push(`PAGE ERROR: ${err.message}`))

await page.goto(URL, { waitUntil: 'networkidle' })
await page.waitForTimeout(9000)

await page.screenshot({ path: 'scripts/shots/00-hero-light.png', ...SHOT })

for (const id of ['statement', 'about', 'experience', 'projects', 'skills', 'contact']) {
  await toSection(page, id)
  await page.waitForTimeout(1200)
  await page.screenshot({ path: `scripts/shots/10-${id}-light.png`, ...SHOT })
}

// flip to dark
await page.evaluate(() => window.scrollTo(0, 0))
await page.waitForTimeout(800)
await page.click('.theme-toggle')
await page.waitForTimeout(1600)
await page.screenshot({ path: 'scripts/shots/20-hero-dark.png', ...SHOT })
for (const id of ['about', 'projects']) {
  await toSection(page, id)
  await page.waitForTimeout(1200)
  await page.screenshot({ path: `scripts/shots/21-${id}-dark.png`, ...SHOT })
}

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
mobile.on('console', (msg) => msg.type() === 'error' && errors.push(`[mobile] ${msg.text()}`))
mobile.on('pageerror', (err) => errors.push(`[mobile] PAGE ERROR: ${err.message}`))
await mobile.goto(URL, { waitUntil: 'networkidle' })
await mobile.waitForTimeout(9000)
await mobile.screenshot({ path: 'scripts/shots/30-mobile-hero.png', ...SHOT })
await toSection(mobile, 'about')
await mobile.waitForTimeout(1200)
await mobile.screenshot({ path: 'scripts/shots/31-mobile-about.png', ...SHOT })
await mobile.click('.nav__burger')
await mobile.waitForTimeout(900)
await mobile.screenshot({ path: 'scripts/shots/32-mobile-menu.png', ...SHOT })

console.log(JSON.stringify({ errors }, null, 2))
await browser.close()
