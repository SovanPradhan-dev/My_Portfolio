import { chromium } from 'playwright-core'

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
})
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
const errors = []
page.on('pageerror', (err) => errors.push(err.stack || err.message))
await page.goto(process.env.CHECK_URL || 'http://localhost:4173/', { waitUntil: 'networkidle' })
await page.waitForTimeout(3000)
console.log(errors.join('\n---\n'))
await browser.close()
