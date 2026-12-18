import { Search, ShieldCheck } from 'lucide-react'
import { AssetVisual } from '@/components/landing/asset-visual'
import {
  type AssetCategory,
  FILTER_CATEGORIES,
  PREVIEW_ASSETS,
  type PreviewAsset,
} from '@/components/landing/landing-data'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface AssetGridProps {
  activeCategory: AssetCategory
  onCategoryChange: (category: AssetCategory) => void
  filteredAssets: PreviewAsset[]
  selectedAsset?: PreviewAsset
  onSelect: (id: string) => void
  onReset: () => void
}

export function AssetGrid({
  activeCategory,
  onCategoryChange,
  filteredAssets,
  selectedAsset,
  onSelect,
  onReset,
}: AssetGridProps) {
  return (
    <div className="p-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {FILTER_CATEGORIES.map((category) => {
            const active = category === activeCategory
            return (
              <button
                key={category}
                type="button"
                onClick={() => onCategoryChange(category)}
                aria-pressed={active}
                className={cn(
                  'rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer',
                  active
                    ? 'bg-action text-content-inverse'
                    : 'border border-line-subtle bg-surface-elevated text-content-secondary hover:text-content-primary',
                )}
              >
                {category}
              </button>
            )
          })}
        </div>
        <span aria-live="polite" className="font-mono text-[11px] text-content-muted">
          {filteredAssets.length} of {PREVIEW_ASSETS.length} assets
        </span>
      </div>

      {filteredAssets.length === 0 ? (
        <div className="flex h-56 flex-col items-center justify-center rounded-xl border border-dashed border-line-strong bg-surface-elevated/40 p-6 text-center">
          <Search className="h-6 w-6 text-content-muted" />
          <p className="mt-2 text-sm font-medium text-content-primary">No matching assets</p>
          <p className="mt-1 text-xs text-content-muted">
            Try clearing your filter or searching for &ldquo;raw&rdquo;, &ldquo;4k&rdquo;, or
            &ldquo;b3_&rdquo;.
          </p>
          <Button size="xs" variant="secondary" className="mt-3" onClick={onReset}>
            Reset Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {filteredAssets.map((asset) => {
            const isSelected = asset.id === selectedAsset?.id
            return (
              <button
                key={asset.id}
                type="button"
                onClick={() => onSelect(asset.id)}
                aria-pressed={isSelected}
                className={cn(
                  'group flex min-w-0 flex-col rounded-xl border p-2.5 text-left transition-colors cursor-pointer',
                  isSelected
                    ? 'border-oxide bg-oxide-soft/45 ring-1 ring-oxide/40'
                    : 'border-line-subtle bg-surface-elevated/45 hover:border-line-strong hover:bg-surface-elevated',
                )}
              >
                <div className="relative w-full">
                  <AssetVisual kind={asset.visualKind} compact />
                  <span className="absolute top-2 right-2 rounded bg-black/70 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                    {asset.formatBadge}
                  </span>
                </div>

                <div className="mt-2.5 flex items-start justify-between gap-2">
                  <span className="truncate font-mono text-xs font-semibold text-content-primary">
                    {asset.filename}
                  </span>
                </div>

                <div className="mt-1 flex items-center justify-between text-[11px] text-content-muted">
                  <span>{asset.size}</span>
                  {asset.deduplicated ? (
                    <span className="inline-flex items-center gap-1 text-status-success">
                      <ShieldCheck className="h-3 w-3" />
                      Dedup
                    </span>
                  ) : (
                    <span className="font-mono text-[10px]">Unique</span>
                  )}
                </div>
                <div className="mt-1 truncate text-[10px] text-content-secondary">
                  {asset.statusNote}
                </div>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
