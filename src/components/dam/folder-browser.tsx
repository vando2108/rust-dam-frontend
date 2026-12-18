import {
  ChevronDown,
  ChevronRight,
  Folder,
  FolderOpen,
  Layers,
  Search,
  Star,
  Upload,
} from 'lucide-react'
import { useState } from 'react'
import { type Asset, folders, inFolder, type Scope } from './library'

const shortcuts = [
  { scope: 'Browser', label: 'All assets', icon: Layers },
  { scope: 'Favorites', label: 'Favorites', icon: Star },
  { scope: 'Local imports', label: 'Local imports', icon: Upload },
] as const

interface FolderBrowserProps {
  assets: Asset[]
  scope: Scope
  folder: string
  onScope: (scope: Scope) => void
  onFolder: (folder: string) => void
}

export function FolderBrowser({ assets, scope, folder, onScope, onFolder }: FolderBrowserProps) {
  const [showEmpty, setShowEmpty] = useState(false)
  const [search, setSearch] = useState('')
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set())
  const query = search.trim().toLowerCase()

  function branch(path: string, children: string[]) {
    const label = path.split('/').pop()
    const open = expanded.has(path) || !!query
    const Icon = open && children.length ? FolderOpen : Folder
    return (
      <li key={path}>
        <div className="dam-tree-row">
          {children.length > 0 && (
            <button
              type="button"
              aria-label={`${open ? 'Collapse' : 'Expand'} ${label}`}
              aria-expanded={open}
              className="dam-disclosure"
              disabled={!!query}
              onClick={() => {
                const next = new Set(expanded)
                if (!next.delete(path)) next.add(path)
                setExpanded(next)
              }}
            >
              {open ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
            </button>
          )}
          <button
            type="button"
            className="dam-folder"
            aria-current={folder === path ? 'location' : undefined}
            title={label}
            onClick={() => onFolder(path)}
          >
            <Icon size={16} />
            <span className="truncate">{label}</span>
          </button>
        </div>
        {open && children.length > 0 && (
          <ul className="ml-4">{children.map((child) => branch(child, []))}</ul>
        )}
      </li>
    )
  }

  const visible = folders.flatMap((name) => {
    const entries = assets.filter((asset) => inFolder(asset, name))
    if (!showEmpty && !entries.length) return []
    const subs = [...new Set(entries.map((asset) => asset.folder))].filter(
      (path) => path !== name && path.toLowerCase().includes(query),
    )
    if (!name.toLowerCase().includes(query) && !subs.length) return []
    return [branch(name, subs)]
  })

  return (
    <div className="dam-panel dam-browser">
      <nav aria-label="Library scope">
        <h2 className="dam-label">Library</h2>
        {shortcuts.map(({ scope: value, label, icon: Icon }) => (
          <button
            type="button"
            key={value}
            onClick={() => onScope(value)}
            aria-current={!folder && value === scope ? 'location' : undefined}
          >
            <Icon size={17} />
            {label}
          </button>
        ))}
      </nav>
      <h2 className="dam-label">Folders</h2>
      <div className="dam-folder-search">
        <Search size={15} />
        <input
          type="search"
          aria-label="Search folders"
          placeholder="Search folders…"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>
      <div className="dam-tree">
        {visible.length ? (
          <ul>{visible}</ul>
        ) : (
          <p className="p-2 text-content-muted">No matching folders</p>
        )}
      </div>
      <label className="dam-empty-toggle">
        Show empty folders
        <input
          type="checkbox"
          role="switch"
          aria-checked={showEmpty}
          className="dam-switch"
          checked={showEmpty}
          onChange={(event) => setShowEmpty(event.target.checked)}
        />
      </label>
    </div>
  )
}
