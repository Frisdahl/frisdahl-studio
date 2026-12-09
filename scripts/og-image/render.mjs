// Renders scripts/og-image/og-image.html to the 1200x630 link-preview image (see the comment in that file).
// playwright-core is not a project dependency: run it where it resolves, for example
//   NODE_PATH=<path to an npx cache's node_modules> node scripts/og-image/render.mjs
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const require = createRequire(import.meta.url)
const { chromium } = require('playwright-core')

const HERE = dirname(fileURLToPath(import.meta.url))
const OUT = process.argv[2] || join(HERE, '../../public/images/og/frisdahl-studio.jpg')

// Uses the installed Chrome, so no Playwright browser download is needed.
const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
await page.goto(pathToFileURL(join(HERE, 'og-image.html')).href)
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: OUT, type: 'jpeg', quality: 90 })
await browser.close()
console.log(`og image: ${OUT}`)
