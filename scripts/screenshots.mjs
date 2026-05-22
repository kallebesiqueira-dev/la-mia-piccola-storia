import { chromium } from 'playwright'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.resolve(__dirname, '..', 'docs', 'screenshots')

const url = process.env.SITE_URL || 'http://localhost:4173/'

const shots = [
  { name: '01-hero', selector: 'section:first-of-type' },
  { name: '02-stats', selector: '#stats' },
  { name: '03-biografia', selector: '#biografia' },
  { name: '04-timeline', selector: '#timeline' },
  { name: '05-clubes', selector: '#clubes' },
  { name: '06-faith', selector: '#faith-section' },
  { name: '07-tribute', selector: '#tribute' },
]

const browser = await chromium.launch()
const context = await browser.newContext({
  viewport: { width: 1280, height: 800 },
  deviceScaleFactor: 1,
})
const page = await context.newPage()

await page.goto(url, { waitUntil: 'networkidle' })
await page.waitForTimeout(1500)

// Full page hero shot
await page.screenshot({
  path: path.join(outDir, '00-full-hero.png'),
  fullPage: false,
})
console.log('saved 00-full-hero.png')

for (const shot of shots) {
  const el = await page.$(shot.selector)
  if (!el) {
    console.warn(`selector ${shot.selector} not found`)
    continue
  }
  await el.scrollIntoViewIfNeeded()
  await page.waitForTimeout(800)
  await el.screenshot({ path: path.join(outDir, `${shot.name}.png`) })
  console.log(`saved ${shot.name}.png`)
}

// Mobile shot
const mobileContext = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 1,
})
const mobilePage = await mobileContext.newPage()
await mobilePage.goto(url, { waitUntil: 'networkidle' })
await mobilePage.waitForTimeout(1500)
await mobilePage.screenshot({
  path: path.join(outDir, '08-mobile-hero.png'),
  fullPage: false,
})
console.log('saved 08-mobile-hero.png')

await browser.close()
