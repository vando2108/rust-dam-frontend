import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { resolve } from 'node:path'
import { promisify } from 'node:util'
import { preview } from 'vite'

const run = promisify(execFile)
const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
const base = server.resolvedUrls.local[0]

async function browser(...args) {
  const { stdout } = await run(
    'agent-browser',
    ['--session', `oxide-test-${process.pid}`, '--json', ...args],
    {
      env: { ...process.env, AGENT_BROWSER_SMOOTH_SCROLLING: 'true' },
      maxBuffer: 2_000_000,
      timeout: 30000,
    },
  )
  const result = JSON.parse(stdout)
  assert.ok(result.success, result.error)
  return result.data
}

async function evaluate(js) {
  return (await browser('eval', js)).result
}

async function audit(page) {
  const { violations } = await browser('a11y')
  assert.deepEqual(
    violations.map(({ id, nodes }) => [id, nodes[0]?.failureSummary]),
    [],
    page,
  )
}

try {
  await browser('open', base)
  await browser('wait', 'header')
  await browser('set', 'media', 'dark', 'reduced-motion')
  await browser('press', 'Tab')
  await browser('press', 'Tab')
  assert.ok(
    await evaluate(`document.activeElement.matches('header a[href="#top"]') &&
     getComputedStyle(document.activeElement).outlineStyle !== 'none'`),
    'Missing visible logo focus',
  )
  await browser('set', 'viewport', '834', '900')
  assert.ok(
    await evaluate('!!document.querySelector("header button[aria-expanded]").offsetWidth'),
    'Tablet menu missing',
  )
  await browser('set', 'viewport', '667', '375')
  await browser('click', 'header button[aria-expanded]')
  const menu = 'nav[aria-label=Mobile]'
  await browser('wait', menu)
  assert.ok(
    await evaluate(
      `document.querySelector('${menu}').getBoundingClientRect().bottom <= innerHeight`,
    ),
    'Landscape menu exceeds viewport',
  )
  await browser('press', 'Escape')
  assert.equal(await evaluate('document.activeElement.getAttribute("aria-expanded")'), 'false')
  await browser('click', 'header button[aria-expanded]')
  await browser('click', '#mobile-menu a[href="#architecture"]')
  assert.equal(await evaluate('location.hash'), '#architecture')
  assert.equal(await evaluate('document.querySelector("#mobile-menu").offsetHeight'), 0)
  await browser('set', 'viewport', '1440', '900')
  assert.equal(await evaluate('getComputedStyle(document.documentElement).scrollBehavior'), 'auto')
  await browser('click', '#top a[href="#preview"]')
  assert.ok(
    await evaluate(
      'document.querySelector("#preview").getBoundingClientRect().top >= document.querySelector("header").offsetHeight',
    ),
    'Sticky header covers preview',
  )
  await browser('press', 'Control+k')
  assert.equal(
    await evaluate('document.activeElement.getAttribute("aria-label")'),
    'Search preview assets',
  )
  await audit('Landing page, dark')
  await browser('click', 'header button[aria-label="Switch to light theme"]')
  await audit('Landing page, light')
  await browser('click', 'header a[href="/login"]')
  await browser('wait', 'form')
  await browser('reload')
  await browser('wait', 'form')
  assert.equal(await evaluate('document.documentElement.dataset.theme'), 'light')
  await audit('Login, light')
  await browser('set', 'viewport', '390', '844')
  await browser('click', 'button[type=submit]')
  await browser('wait', '[role=alert]')
  assert.equal(await evaluate('document.activeElement.type'), 'email')
  await audit('Login errors, mobile light')
  await browser('fill', 'input[type=email]', `${'a'.repeat(60)}@example.org`)
  await browser('fill', 'input[type=password]', 'sample-only')
  await browser('click', 'button[type=submit]')
  await browser('wait', '[role=status]')
  assert.ok(
    await evaluate('document.documentElement.scrollWidth <= innerWidth'),
    'Long input causes horizontal scroll',
  )
  await browser('click', 'button[aria-label="Switch to dark theme"]')
  await audit('Demo confirmation, mobile dark')
  await browser('click', '[role=status] a')
  await browser('wait', '.dam-grid')
  assert.equal(await evaluate('location.pathname'), '/dam')
  assert.ok(
    await evaluate('document.documentElement.scrollWidth <= innerWidth'),
    'Mobile library overflow',
  )
  assert.equal(
    await evaluate(
      'getComputedStyle(document.querySelector(".dam-grid")).gridTemplateColumns.split(" ").length',
    ),
    2,
    'Mobile gallery',
  )
  await audit('Mobile gallery, dark')
  await browser('click', 'button[aria-label="Browse folders"]')
  await browser('wait', 'dialog[open] input[aria-label="Search folders"]')
  await browser('press', 'Escape')
  assert.equal(
    await evaluate('document.activeElement.getAttribute("aria-label")'),
    'Browse folders',
  )
  await browser('click', 'button[aria-label^="Filter assets"]')
  await browser('wait', 'dialog[open] fieldset')
  await browser('click', 'dialog button[aria-label=Close]')
  await browser('click', 'button[aria-label="Open campaign_intro.raw"]')
  await browser('wait', 'dialog[open] a[download]')
  await browser('click', 'button[aria-label="Next asset"]')
  assert.equal(
    await evaluate('document.querySelector("dialog a[download]").download'),
    'form_outline_9401.eps.preview.webp',
  )
  await audit('Mobile asset dialog')
  await browser('press', 'Escape')
  await browser('set', 'viewport', '1340', '736')
  await browser('reload')
  await browser('wait', '.dam-grid')
  const columns = () =>
    evaluate(
      'getComputedStyle(document.querySelector(".dam-grid")).gridTemplateColumns.split(" ").length',
    )
  assert.equal(await columns(), 5, 'Comfortable gallery at the reference desktop size')
  await browser('click', 'button[aria-label="Compact view"]')
  assert.equal(await columns(), 10, 'Compact gallery at the reference desktop size')
  await browser('click', 'button[aria-label="Gallery view"]')
  assert.equal(await columns(), 5)
  await browser('press', 'Control+k')
  assert.equal(await evaluate('document.activeElement.getAttribute("aria-label")'), 'Search assets')
  await audit('Asset library, dark')
  await browser('click', 'button[aria-label="Workspace settings"]')
  await browser('click', '.dam-menu button')
  assert.equal(await evaluate('document.documentElement.dataset.theme'), 'light')
  await audit('Asset library, light')
  await browser('click', 'button[aria-label="Import files"]')
  await browser('upload', 'input[type=file]', resolve('public/dam/coast.webp'))
  await browser('wait', 'button[aria-label="Open coast.webp"] img')
  assert.equal(await evaluate('document.querySelectorAll(".dam-tile").length'), 1)
  assert.ok(await evaluate('document.querySelector(".dam-art img").src.startsWith("blob:")'))
  await browser('click', 'a[aria-label="OxideDAM home"]')
  await browser('wait', '#preview')
  await browser('click', 'header button[aria-label="Switch to dark theme"]')
  await browser('set', 'viewport', '390', '844')
  assert.ok(
    await evaluate('document.documentElement.scrollWidth <= innerWidth'),
    'Mobile landing page overflow',
  )
  await audit('Landing page, mobile dark')
  console.log('Browser checks passed')
} finally {
  try {
    await browser('close')
  } finally {
    await server.close()
  }
}
