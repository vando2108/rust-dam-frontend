import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, it, vi } from 'vitest'
import { FilterPanel } from '@/components/dam/filter-panel'
import { localAsset, sampleAssets } from '@/components/dam/library'
import { Workspace } from '@/components/dam/workspace'
import { renderRoute } from './render-route'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

it('combines folder, keyword and category filters and resets pagination', async () => {
  const user = userEvent.setup()
  await renderRoute(<Workspace />)
  const main = within(screen.getByRole('main'))
  await user.click(main.getByRole('button', { name: 'Next page' }))
  expect(main.getByTitle('coastal_reel.mp4')).toBeTruthy()
  await user.click(screen.getByRole('button', { name: 'Product Photo Shoots' }))
  expect(main.getByTitle('product_phone_blue.jpg')).toBeTruthy()
  expect(main.queryByTitle('coastal_reel.mp4')).toBeNull()
  await user.type(screen.getByRole('searchbox', { name: 'Search assets' }), 'PHONE')
  expect(main.queryByTitle('studio_lighting.jpg')).toBeNull()
  await user.click(screen.getByRole('checkbox', { name: 'Images' }))
  expect(main.getByText('No matching assets')).toBeTruthy()
  await user.click(screen.getByRole('button', { name: 'Reset filters' }))
  expect(main.getByTitle('product_phone_blue.jpg')).toBeTruthy()
})

it('shows matches nested under the correct folder and reveals empty folders on request', async () => {
  const user = userEvent.setup()
  await renderRoute(<Workspace />)
  const sidebar = within(screen.getByRole('complementary', { name: 'Folders' }))
  expect(sidebar.queryByText('Review Queue')).toBeNull()
  await user.click(sidebar.getByRole('switch'))
  await user.click(sidebar.getByText('Review Queue'))
  expect(screen.getByText('No matching assets')).toBeTruthy()
  await user.type(sidebar.getByRole('searchbox'), 'Aerial')
  await user.click(sidebar.getByText('Aerial'))
  expect(screen.getByTitle('drone_footage_6k.mp4')).toBeTruthy()
  expect(screen.queryByTitle('video_b_roll_01.mp4')).toBeNull()
})

it('keeps favorites in view across layout changes and removes the last match', async () => {
  const user = userEvent.setup()
  await renderRoute(<Workspace />)
  const favorite = () => screen.getByRole('button', { name: 'Favorite brand_guidelines.pdf' })
  await user.click(favorite())
  await user.click(screen.getByRole('button', { name: 'Favorites' }))
  await user.click(screen.getByRole('button', { name: 'List view' }))
  expect(favorite().getAttribute('aria-pressed')).toBe('true')
  expect(screen.queryByText('asset_archive.zip')).toBeNull()
  await user.click(favorite())
  await user.click(screen.getByRole('button', { name: 'Show all assets' }))
  expect(screen.getByText('asset_archive.zip')).toBeTruthy()
})

it('keeps the query, filters and stars when changing layouts', async () => {
  const user = userEvent.setup()
  await renderRoute(<Workspace />)
  const search = screen.getByRole<HTMLInputElement>('searchbox', { name: 'Search assets' })
  await user.type(search, 'portrait')
  await user.click(screen.getByRole('checkbox', { name: 'Images' }))
  await user.click(screen.getByRole('button', { name: 'Favorite portrait_julia_02.jpg' }))

  for (const name of ['Compact view', 'List view', 'Gallery view']) {
    await user.click(screen.getByRole('button', { name }))
    expect(screen.getByRole('button', { name, pressed: true })).toBeTruthy()
    expect(search.value).toBe('portrait')
    expect(screen.getByRole('checkbox', { name: 'Images', checked: false })).toBeTruthy()
    expect(
      screen.getByRole('button', { name: 'Favorite portrait_julia_02.jpg', pressed: true }),
    ).toBeTruthy()
    expect(screen.queryByTitle('campaign_intro.raw')).toBeNull()
  }
})

it('expands uncommon types and resets type and status filters together', async () => {
  const user = userEvent.setup()
  await renderRoute(<Workspace />)
  const filters = within(screen.getByRole('complementary', { name: 'Filters' }))
  await user.click(filters.getByRole('button', { name: /Show \d+ more/ }))
  await user.click(filters.getByRole('checkbox', { name: 'Containers' }))
  await user.click(filters.getByRole('checkbox', { name: 'Pending' }))
  expect(screen.queryByTitle('asset_archive.zip')).toBeNull()
  expect(screen.queryByTitle('social_ad_motion.gif')).toBeNull()
  await user.click(filters.getByRole('button', { name: 'Reset filters' }))
  expect(screen.getByTitle('asset_archive.zip')).toBeTruthy()
  expect(screen.getByTitle('social_ad_motion.gif')).toBeTruthy()
})

it('excludes one category without discarding status filters', async () => {
  const onChange = vi.fn()
  const user = userEvent.setup()
  render(<FilterPanel assets={sampleAssets} excluded={['Pending']} onChange={onChange} />)
  await user.click(screen.getByRole('checkbox', { name: 'Images' }))
  expect(onChange).toHaveBeenCalledWith(['Pending', 'Images'])
})

it('treats local files as local even when they share a sample name', () => {
  const file = new File(['demo'], 'brand_guidelines.pdf', { type: 'application/pdf' })
  const asset = localAsset(file, 'local-0')
  expect(asset).toMatchObject({
    category: 'Documents',
    folder: 'Local imports',
    format: 'PDF',
    file,
    status: 'Local file',
  })
  expect(sampleAssets.some((item) => item.id === asset.id)).toBe(false)
})
