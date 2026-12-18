import { chromium } from 'playwright-core'

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
})
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' })
await page.waitForTimeout(9000)
const info = await page.evaluate(() => {
  const el = document.querySelector('.hero__scroll')
  if (!el) return 'missing'
  const rect = el.getBoundingClientRect()
  const cs = getComputedStyle(el)
  return {
    rect: { x: rect.x, y: rect.y, w: rect.width, h: rect.height },
    opacity: cs.opacity,
    visibility: cs.visibility,
    color: cs.color,
    transform: cs.transform,
    display: cs.display,
    text: el.textContent,
  }
})
console.log(JSON.stringify(info, null, 2))
await page.evaluate(() => document.querySelector('.hero').scrollIntoView())
await page.screenshot({ path: 'scripts/shots/debug-hero-top.png', clip: { x: 1100, y: 200, width: 180, height: 400 } })
await browser.close()
