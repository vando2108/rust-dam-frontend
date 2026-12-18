import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, it, vi } from 'vitest'
import { DashboardPreview } from '@/components/landing/dashboard-preview'
import { DeveloperSection } from '@/components/landing/developer-section'
import { PREVIEW_ASSETS } from '@/components/landing/landing-data'
import { renderRoute } from './render-route'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

it('keeps filters, inspector and download in sync, including no matches', async () => {
  const user = userEvent.setup()
  await renderRoute(<DashboardPreview />)
  expect(screen.getByRole('link', { name: 'Open library' }).getAttribute('href')).toBe('/dam')
  await user.click(screen.getByRole('button', { name: 'Videos' }))
  expect(screen.queryByText('dsc_4092.raw')).toBeNull()
  expect(screen.queryByText('audio_track_master.mp3')).toBeNull()
  expect(screen.getByRole('button', { name: 'Videos', pressed: true })).toBeTruthy()
  const video = PREVIEW_ASSETS.find((asset) => asset.formatBadge === 'Video')
  const metadata = screen.getByRole('link', { name: 'Download metadata' })
  const payload = decodeURIComponent(metadata.getAttribute('href')?.split(',')[1] ?? '')
  expect(JSON.parse(payload)).toEqual(video)
  await user.type(screen.getByRole('textbox'), 'missing')
  expect(screen.getByText('No matching assets')).toBeTruthy()
  expect(screen.queryByRole('link', { name: 'Download metadata' })).toBeNull()
  expect(screen.queryByRole('button', { name: /Copy hash/ })).toBeNull()
  await user.click(screen.getByRole('button', { name: 'Reset Filters' }))
  expect(screen.getByRole('button', { name: 'All', pressed: true })).toBeTruthy()
})

it('finds an asset by the full hash copied from the inspector', async () => {
  const user = userEvent.setup()
  await renderRoute(<DashboardPreview />)
  const asset = PREVIEW_ASSETS[2]
  await user.click(screen.getByRole('button', { name: new RegExp(asset.filename) }))
  await user.click(screen.getByRole('button', { name: 'Copy hash' }))
  const hash = await navigator.clipboard.readText()
  expect(hash).toBe(asset.fullHash)
  await user.click(screen.getByRole('textbox'))
  await user.paste(hash)
  expect(screen.getByText(/^1 of /)).toBeTruthy()
  expect(
    screen.getByRole('button', { name: new RegExp(asset.filename), pressed: true }),
  ).toBeTruthy()
})

it('reports denied clipboard access for both hashes and developer examples', async () => {
  const user = userEvent.setup()
  vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('Denied'))
  await renderRoute(
    <>
      <DashboardPreview />
      <DeveloperSection />
    </>,
  )
  const copies = screen.getAllByRole('button', { name: /^Copy/ })
  expect(copies.length).toBeGreaterThanOrEqual(3)
  for (const button of copies) await user.click(button)
  expect(screen.queryAllByText('Copied')).toHaveLength(0)
  expect(screen.getAllByText('Copy failed')).toHaveLength(copies.length)
})

it('clears copy feedback when the selected asset changes', async () => {
  const user = userEvent.setup()
  await renderRoute(<DashboardPreview />)
  await user.click(screen.getByRole('button', { name: 'Copy hash' }))
  expect(await screen.findByText('Copied')).toBeTruthy()
  await user.click(screen.getByRole('button', { name: 'Documents' }))
  expect(screen.queryByText('Copied')).toBeNull()
  expect(screen.getByRole('link', { name: 'Download metadata' }).getAttribute('download')).toBe(
    'brand_guidelines.pdf.json',
  )
})

it('copies exactly the displayed examples, without prompts or terminal output', async () => {
  const user = userEvent.setup()
  const { container } = render(<DeveloperSection />)
  for (const [index, button] of screen.getAllByRole('button', { name: /^Copy/ }).entries()) {
    await user.click(button)
    const value = await navigator.clipboard.readText()
    expect(value).toBe(container.querySelectorAll('pre')[index].textContent)
    expect(value).not.toMatch(/^[$✓]/m)
  }
})
