import { ArrowLeft, ArrowRight, Download, Star } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { AssetArtwork, useLocalUrl } from './asset-artwork'
import { AssetStatus } from './asset-results'
import { Dialog } from './controls'
import type { Asset } from './library'

function AssetDetails({ asset }: { asset: Asset }) {
  const url = useLocalUrl(asset.file, true)
  const source = url ?? asset.thumbnail
  const metadata = {
    name: asset.name,
    format: asset.format,
    category: asset.category,
    folder: asset.folder,
    status: asset.status,
  }
  return (
    <>
      <div className="dam-detail-preview">
        <AssetArtwork asset={asset} />
      </div>
      <div className="space-y-3 p-5 text-sm">
        <div aria-live="polite" className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium wrap-anywhere">{asset.name}</span>
          <AssetStatus asset={asset} />
        </div>
        <p className="text-xs text-content-secondary">
          {asset.folder} · {asset.category}{' '}
          {asset.file ? `· ${asset.file.size.toLocaleString()} bytes` : '· Sample asset'}
        </p>
        <a
          className={buttonVariants({ size: 'sm', className: 'dam-import' })}
          href={
            source ??
            `data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify(metadata, null, 2))}`
          }
          download={asset.file ? asset.name : `${asset.name}.${source ? 'preview.webp' : 'json'}`}
        >
          <Download size={14} />
          {asset.file ? 'Download file' : source ? 'Download preview' : 'Download metadata'}
        </a>
      </div>
    </>
  )
}

interface DialogProps {
  asset: Asset
  favorite: boolean
  onToggle: () => void
  onPrevious?: () => void
  onNext?: () => void
  onClose: () => void
}

export function AssetDialog({
  asset,
  favorite,
  onToggle,
  onPrevious,
  onNext,
  onClose,
}: DialogProps) {
  return (
    <Dialog title="Asset details" onClose={onClose}>
      <AssetDetails key={asset.id} asset={asset} />
      <div className="flex items-center justify-between border-t border-line-subtle p-3">
        <Button size="sm" variant="ghost" aria-pressed={favorite} onClick={onToggle}>
          <Star size={14} className={favorite ? 'fill-status-warning text-status-warning' : ''} />
          Favorite
        </Button>
        <div className="flex gap-1">
          <Button
            size="icon"
            variant="secondary"
            aria-label="Previous asset"
            disabled={!onPrevious}
            onClick={onPrevious}
          >
            <ArrowLeft size={15} />
          </Button>
          <Button
            size="icon"
            variant="secondary"
            aria-label="Next asset"
            disabled={!onNext}
            onClick={onNext}
          >
            <ArrowRight size={15} />
          </Button>
        </div>
      </div>
    </Dialog>
  )
}
