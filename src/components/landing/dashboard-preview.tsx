import { Link } from '@tanstack/react-router'
import { ArrowUpRight, HardDrive, Search } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { OxideLogo } from '@/components/brand/oxide-logo'
import { AssetGrid } from '@/components/landing/asset-grid'
import { AssetInspector } from '@/components/landing/asset-inspector'
import { type AssetCategory, PREVIEW_ASSETS } from '@/components/landing/landing-data'
import { PreviewSidebar } from '@/components/landing/preview-sidebar'
import { Badge } from '@/components/ui/badge'

export function DashboardPreview() {
  const [activeCategory, setActiveCategory] = useState<AssetCategory>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedAssetId, setSelectedAssetId] = useState(PREVIEW_ASSETS[0].id)
  const searchInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchInputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const filteredAssets = PREVIEW_ASSETS.filter((asset) => {
    const matchesCategory = activeCategory === 'All' || asset.categories.includes(activeCategory)
    if (!matchesCategory) {
      return false
    }
    if (!normalizedQuery) {
      return true
    }
    return (
      asset.filename.toLowerCase().includes(normalizedQuery) ||
      asset.blake3.toLowerCase().includes(normalizedQuery) ||
      asset.fullHash.toLowerCase().includes(normalizedQuery) ||
      asset.formatBadge.toLowerCase().includes(normalizedQuery) ||
      asset.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
    )
  })

  const selectedAsset =
    filteredAssets.find((asset) => asset.id === selectedAssetId) ?? filteredAssets[0]

  return (
    <section id="preview" aria-labelledby="preview-title" className="pb-20 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-line-strong bg-surface-card shadow-oxide-card">
          <h2 id="preview-title" className="sr-only">
            Sample asset library
          </h2>
          <div className="flex items-center justify-between border-b border-line-subtle bg-surface-chrome px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ef4444]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#f59e0b]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e]/80" />
            </div>
            <div className="rounded-md border border-line-subtle bg-surface-card px-3 py-0.5 font-mono text-[11px] text-content-muted">
              Demo workspace / prod-media
            </div>
            <Badge variant="success" size="xs" className="hidden font-mono sm:inline-flex">
              Sample data
            </Badge>
          </div>

          {/* App Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-subtle bg-surface-card px-4 py-3">
            <OxideLogo className="scale-90 origin-left" />

            <div className="relative min-w-[210px] flex-1 max-w-md">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-content-muted" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                name="asset-search"
                spellCheck={false}
                autoComplete="off"
                placeholder="Search assets, tags, hash…"
                aria-label="Search preview assets"
                aria-keyshortcuts="Meta+k Control+k"
                className="h-9 w-full rounded-lg border border-line-subtle bg-surface-elevated pr-12 pl-9 text-base sm:text-xs text-content-primary placeholder:text-content-muted focus-visible:border-oxide"
              />
              <kbd className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 rounded border border-line-subtle bg-surface-card px-1.5 py-0.5 font-mono text-[10px] text-content-muted">
                ⌘K
              </kbd>
            </div>

            <Link
              to="/dam"
              className="inline-flex items-center gap-1 text-xs font-medium text-oxide hover:underline"
            >
              Open library <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-[210px_minmax(0,1fr)_290px]">
            <PreviewSidebar />
            <AssetGrid
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              filteredAssets={filteredAssets}
              selectedAsset={selectedAsset}
              onSelect={setSelectedAssetId}
              onReset={() => {
                setSearchQuery('')
                setActiveCategory('All')
                searchInputRef.current?.focus()
              }}
            />
            {selectedAsset && (
              <AssetInspector key={selectedAsset.id} selectedAsset={selectedAsset} />
            )}
          </div>

          {/* Bottom Storage Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line-subtle bg-surface-chrome px-4 py-2 font-mono text-[11px] text-content-muted">
            <span className="inline-flex items-center gap-2">
              <HardDrive className="h-3.5 w-3.5 text-oxide" />
              <span>
                S3 Primary Storage • <strong className="text-content-primary">12.4 TB</strong> used
                • <strong className="text-status-success">5.1 TB saved</strong> via deduplication
              </span>
            </span>
            <span>Worker Pool: 8 Rust threads • 0.0% GC pause</span>
          </div>
        </div>
      </div>
    </section>
  )
}
