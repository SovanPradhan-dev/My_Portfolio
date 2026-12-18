// Headless smoke test: loads the built site, waits for the preloader + 3D scene,
// and fails loudly on console errors (e.g. GLSL compile errors).
import { chromium } from 'playwright-core'

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const URL = process.env.CHECK_URL || 'http://localhost:4173/'

const browser = await chromium.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
})
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })

const errors = []
const warnings = []
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(msg.text())
  if (msg.type() === 'warning') warnings.push(msg.text())
})
page.on('pageerror', (err) => errors.push(`PAGE ERROR: ${err.message}`))

await page.goto(URL, { waitUntil: 'networkidle' })
await page.waitForTimeout(5000)

const info = await page.evaluate(() => {
  const canvases = [...document.querySelectorAll('canvas')]
  const gl = canvases.map((c) => {
    const ctx = c.getContext('webgl2') || c.getContext('webgl')
    return ctx ? `${c.width}x${c.height}` : 'no-context'
  })
  return {
    title: document.title,
    canvases: canvases.length,
    glCanvases: gl,
    heroTitle: document.querySelector('.hero__title')?.textContent?.trim(),
    sections: [...document.querySelectorAll('section')].map((s) => s.id || s.className.split(' ')[0]),
    preloaderVisible: !!document.querySelector('.preloader'),
    navLinks: document.querySelectorAll('.nav__links a').length,
    projectCards: document.querySelectorAll('.project-card').length,
    skillCards: document.querySelectorAll('.skill-card').length,
    bodyHeight: document.body.scrollHeight,
    scrollWidth: document.documentElement.scrollWidth,
    windowWidth: window.innerWidth,
  }
})

await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
await page.waitForTimeout(2500)
const afterScroll = await page.evaluate(() => window.scrollY)

await page.screenshot({ path: 'scripts/smoke.png', fullPage: false })

console.log(JSON.stringify({ info, afterScroll, errors, warnings: warnings.slice(0, 10) }, null, 2))

await browser.close()
if (errors.length) process.exit(1)
