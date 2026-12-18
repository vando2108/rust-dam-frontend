import { Play, SearchX, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AssetArtwork } from './asset-artwork'
import type { Asset, Layout } from './library'

export function AssetStatus({ asset }: { asset: Asset }) {
  return (
    <span className="dam-status">
      <span className="dam-dot" data-status={asset.status} />
      {asset.status}
    </span>
  )
}

interface AssetResultsProps {
  assets: Asset[]
  favorites: Set<string>
  layout: Layout
  onOpen: (id: string) => void
  onFavorite: (id: string) => void
  onReset: () => void
}

export function AssetResults({
  assets,
  favorites,
  layout,
  onOpen,
  onFavorite,
  onReset,
}: AssetResultsProps) {
  const list = layout === 'list'
  if (!assets.length) {
    return (
      <div className="grid justify-items-center gap-3 px-4 py-20 text-center">
        <SearchX size={28} className="text-content-muted" />
        <h2 className="text-sm font-semibold">No matching assets</h2>
        <p className="text-xs text-content-secondary">Try another folder, search term or filter.</p>
        <Button size="sm" variant="secondary" onClick={onReset}>
          Show all assets
        </Button>
      </div>
    )
  }

  return (
    <ul className={list ? 'dam-list' : 'dam-grid'}>
      {assets.map((asset) => {
        const favorite = favorites.has(asset.id)
        return (
          <li key={asset.id} className="dam-tile">
            <button
              type="button"
              className="dam-open"
              aria-label={`Open ${asset.name}`}
              onClick={() => onOpen(asset.id)}
              title={asset.name}
            >
              <div className="dam-preview">
                <AssetArtwork asset={asset} />
                <span className="dam-extension">{asset.format}</span>
                {asset.category === 'Videos' && (
                  <span className="dam-video">
                    <Play size={14} fill="currentColor" />
                  </span>
                )}
              </div>
              <span className="dam-filename">
                {layout === 'compact' && !asset.file
                  ? asset.name.replace(/\.[^.]+$/, '')
                  : asset.name}
              </span>
              {list && <span className="truncate text-content-muted">{asset.folder}</span>}
              <AssetStatus asset={asset} />
            </button>
            <button
              type="button"
              className="dam-favorite"
              aria-label={`Favorite ${asset.name}`}
              aria-pressed={favorite}
              title={favorite ? 'Remove from favorites' : 'Add to favorites'}
              onClick={() => onFavorite(asset.id)}
            >
              <Star size={15} fill={favorite ? 'currentColor' : 'none'} />
            </button>
          </li>
        )
      })}
    </ul>
  )
}
