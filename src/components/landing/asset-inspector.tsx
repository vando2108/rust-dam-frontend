import { Download, Sparkles } from 'lucide-react'
import { AssetVisual } from '@/components/landing/asset-visual'
import type { PreviewAsset } from '@/components/landing/landing-data'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { CopyButton } from '@/components/ui/copy-button'

export function AssetInspector({ selectedAsset }: { selectedAsset: PreviewAsset }) {
  return (
    <aside
      aria-label="Selected asset"
      className="border-t border-line-subtle bg-surface-elevated/35 p-4 lg:border-t-0 lg:border-l"
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-semibold text-content-primary">Selected Asset</span>
        <Badge variant="oxide" size="xs" className="font-mono">
          {selectedAsset.formatBadge}
        </Badge>
      </div>

      <AssetVisual kind={selectedAsset.visualKind} />

      <div className="mt-3">
        <div className="truncate font-mono text-xs font-semibold text-content-primary">
          {selectedAsset.filename}
        </div>
        <div className="mt-0.5 text-[11px] text-content-muted">
          {selectedAsset.size} • {selectedAsset.dimensions}
        </div>
      </div>

      <div className="mt-4 space-y-3 border-t border-line-subtle pt-3">
        <div>
          <div className="flex items-center justify-between text-[10px] font-semibold tracking-wider text-content-muted uppercase">
            <span>BLAKE3 Hash</span>
            <CopyButton text={selectedAsset.fullHash} label="hash" />
          </div>
          <div className="mt-1 rounded-md border border-line-subtle bg-surface-code px-2.5 py-1.5 font-mono text-[11px] text-content-primary wrap-anywhere">
            {selectedAsset.fullHash}
          </div>
        </div>

        <div>
          <div className="text-[10px] font-semibold tracking-wider text-content-muted uppercase">
            Media Processing
          </div>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {selectedAsset.processing.map((item) => (
              <span
                key={item.label}
                className="rounded-md border border-line-subtle bg-surface-card px-2 py-0.5 font-mono text-[10px] text-content-secondary"
              >
                {item.label} <span className="text-status-success">({item.latency})</span>
              </span>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-1 text-[10px] font-semibold tracking-wider text-content-muted uppercase">
            <Sparkles className="h-3 w-3 text-oxide" />
            AI Metadata Tags
          </div>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {selectedAsset.tags.map((tag) => (
              <Badge key={tag} variant="neutral" size="xs">
                #{tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-2 border-t border-line-subtle pt-3">
        <a
          className={buttonVariants({ size: 'sm' })}
          href={`data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify(selectedAsset, null, 2))}`}
          download={`${selectedAsset.filename}.json`}
        >
          <Download className="h-3.5 w-3.5" />
          Download metadata
        </a>
        <p className="text-center text-[11px] text-content-muted">
          Sample JSON · Original files are not available
        </p>
      </div>
    </aside>
  )
}
