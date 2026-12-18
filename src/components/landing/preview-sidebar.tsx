import { Activity, Database, FolderOpen, Image as ImageIcon, Layers, Webhook } from 'lucide-react'
import { SIDEBAR_ITEMS } from '@/components/landing/landing-data'

function SidebarIcon({ id }: { id: (typeof SIDEBAR_ITEMS)[number]['id'] }) {
  switch (id) {
    case 'library':
      return <ImageIcon className="h-3.5 w-3.5" />
    case 'collections':
      return <FolderOpen className="h-3.5 w-3.5" />
    case 'pipelines':
      return <Layers className="h-3.5 w-3.5" />
    case 'webhooks':
      return <Webhook className="h-3.5 w-3.5" />
    case 'buckets':
      return <Database className="h-3.5 w-3.5" />
    case 'health':
      return <Activity className="h-3.5 w-3.5" />
  }
}

export function PreviewSidebar() {
  return (
    <aside
      aria-label="Sample workspace"
      className="hidden border-r border-line-subtle bg-surface-elevated/45 p-3 lg:block"
    >
      <h3 className="mb-2 px-2 text-[10px] font-semibold tracking-wider text-content-muted uppercase">
        Sample workspace
      </h3>
      <ul className="space-y-1">
        {SIDEBAR_ITEMS.map((item) => (
          <li
            key={item.id}
            className={
              item.id === 'library'
                ? 'rounded-lg bg-oxide-soft text-oxide'
                : 'text-content-secondary'
            }
          >
            <div className="flex items-center justify-between gap-1 px-2 py-2 text-xs font-medium">
              <span className="flex items-center gap-2 truncate">
                <SidebarIcon id={item.id} />
                <span className="truncate">{item.label}</span>
              </span>
              <span className="font-mono text-[10px]">{item.count}</span>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-6 rounded-xl border border-line-subtle bg-surface-card p-3">
        <div className="flex items-center justify-between text-[11px] font-medium text-content-secondary">
          <span>BLAKE3 Dedup Ratio</span>
          <span className="font-mono text-oxide">42.1%</span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-elevated">
          <div className="h-full w-[42%] rounded-full bg-oxide" />
        </div>
        <p className="mt-2 text-[10px] text-content-muted">
          Zero-copy blocks shared across 14.8k objects
        </p>
      </div>
    </aside>
  )
}
