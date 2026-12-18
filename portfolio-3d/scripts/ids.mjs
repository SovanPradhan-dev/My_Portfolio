import { chromium } from 'playwright-core'

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
})
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
const errors = []
page.on('console', (msg) => (msg.type() === 'error' || msg.type() === 'warning') && errors.push(`${msg.type()}: ${msg.text()}`))
page.on('pageerror', (err) => errors.push(`PAGE ERROR: ${err.stack?.split('\n').slice(0, 6).join('\n')}`))
await page.goto('http://localhost:5174/', { waitUntil: 'networkidle' })
await page.waitForTimeout(3500)
const state = await page.evaluate(() => ({
  ids: [...document.querySelectorAll('[id]')].map((el) => `${el.tagName.toLowerCase()}#${el.id}`),
  bodyText: document.body.innerText.slice(0, 120),
}))
console.log(JSON.stringify({ state, errors: errors.slice(0, 6) }, null, 2))
await browser.close()
