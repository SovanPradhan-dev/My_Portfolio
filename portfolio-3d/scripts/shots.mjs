// Visual check: screenshots of every section, desktop + mobile.
import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const URL = process.env.CHECK_URL || 'http://localhost:4173/'

mkdirSync('scripts/shots', { recursive: true })

const browser = await chromium.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
})

const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
const errors = []
page.on('console', (msg) => msg.type() === 'error' && errors.push(msg.text()))
page.on('pageerror', (err) => errors.push(`PAGE ERROR: ${err.message}`))

await page.goto(URL, { waitUntil: 'networkidle' })
await page.waitForTimeout(9000) // let the preloader finish

await page.screenshot({ path: 'scripts/shots/00-hero.png', timeout: 150000 })

const sections = [
  { id: 'statement', offset: 0, name: '01-statement' },
  { id: 'about', offset: 0, name: '02-about' },
  { id: 'experience', offset: 0, name: '03-experience' },
  { id: 'projects', offset: 0, name: '04-projects' },
  { id: 'skills', offset: 0, name: '05-skills' },
  { id: 'contact', offset: 0, name: '06-contact' },
]

for (const s of sections) {
  await page.evaluate(
    ({ id, offset }) => {
      const el = document.getElementById(id)
      window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + offset)
    },
    s,
  )
  await page.waitForTimeout(1500)
  await page.screenshot({ path: `scripts/shots/${s.name}.png`, timeout: 150000 })
}

// deep-dive on the experience cards
await page.evaluate(() => {
  const el = document.querySelector('.exp-project')
  window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 120)
})
await page.waitForTimeout(1200)
await page.screenshot({ path: 'scripts/shots/03b-exp-project.png', timeout: 150000 })

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
mobile.on('console', (msg) => msg.type() === 'error' && errors.push(`[mobile] ${msg.text()}`))
mobile.on('pageerror', (err) => errors.push(`[mobile] PAGE ERROR: ${err.message}`))
await mobile.goto(URL, { waitUntil: 'networkidle' })
await mobile.waitForTimeout(9000)
await mobile.screenshot({ path: 'scripts/shots/10-mobile-hero.png', timeout: 150000 })
await mobile.evaluate(() => window.scrollTo(0, document.getElementById('about').offsetTop))
await mobile.waitForTimeout(1200)
await mobile.screenshot({ path: 'scripts/shots/11-mobile-about.png', timeout: 150000 })
await mobile.click('.nav__burger')
await mobile.waitForTimeout(900)
await mobile.screenshot({ path: 'scripts/shots/12-mobile-menu.png', timeout: 150000 })

console.log(JSON.stringify({ errors }, null, 2))
await browser.close()

