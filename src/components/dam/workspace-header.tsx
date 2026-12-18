import { Link } from '@tanstack/react-router'
import {
  Aperture,
  Bell,
  Folder,
  Moon,
  PanelLeft,
  Plus,
  Search,
  Settings,
  Star,
  Sun,
  Upload,
} from 'lucide-react'
import { type RefObject, useState } from 'react'
import { buttonVariants } from '@/components/ui/button'
import { useThemeStore } from '@/stores/theme-store'
import { Dialog, Menu } from './controls'
import { type Asset, type Scope, type Status, statuses } from './library'

interface HeaderProps {
  assets: Asset[]
  input: RefObject<HTMLInputElement | null>
  search: string
  onSearch: (value: string) => void
  onBrowse: () => void
  onScope: (scope: Scope) => void
  onStatus: (status: Status) => void
  onImport: (files: File[]) => void
}

export function WorkspaceHeader({
  assets,
  input,
  search,
  onSearch,
  onBrowse,
  onScope,
  onStatus,
  onImport,
}: HeaderProps) {
  const [importing, setImporting] = useState(false)
  const theme = useThemeStore((state) => state.theme)
  const toggleTheme = useThemeStore((state) => state.toggleTheme)

  return (
    <header className="dam-header">
      <div className="dam-brand">
        <Link to="/" aria-label="OxideDAM home">
          <Aperture size={28} strokeWidth={2.2} />
          OxideDAM
        </Link>
        <button
          type="button"
          className="dam-control"
          aria-label="Browse folders"
          title="Browse folders"
          onClick={onBrowse}
        >
          <PanelLeft size={17} />
        </button>
      </div>
      <div className="dam-search">
        <Search size={17} />
        <input
          ref={input}
          type="search"
          aria-label="Search assets"
          aria-keyshortcuts="Meta+k Control+k"
          placeholder="Search assets and folders…"
          value={search}
          onChange={(event) => onSearch(event.target.value)}
        />
        {!search && <kbd>⌘ K</kbd>}
      </div>
      <div className="dam-actions">
        <button
          type="button"
          className="dam-import"
          aria-label="Import files"
          title="Import files"
          onClick={() => setImporting(true)}
        >
          <Plus size={17} strokeWidth={2.25} />
          <span>Import</span>
        </button>
        <Menu label="Processing activity" trigger={<Bell size={18} />}>
          {(close) => (
            <>
              <p>Processing activity · demo</p>
              {statuses.map((status) => (
                <button
                  type="button"
                  key={status}
                  onClick={() => {
                    onStatus(status)
                    close()
                  }}
                >
                  <span className="dam-dot" data-status={status} />
                  {status}
                  <span className="ml-auto">
                    {assets.filter((asset) => asset.status === status).length}
                  </span>
                </button>
              ))}
            </>
          )}
        </Menu>
        <Menu label="Workspace settings" trigger={<Settings size={18} />}>
          {(close) => (
            <>
              <p>Appearance</p>
              <button
                type="button"
                onClick={() => {
                  toggleTheme()
                  close()
                }}
              >
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                {theme === 'dark' ? 'Use light theme' : 'Use dark theme'}
              </button>
            </>
          )}
        </Menu>
        <Menu
          label="Demo profile"
          className="dam-avatar"
          trigger={
            <img
              src="/dam/julia.webp"
              alt=""
              width="32"
              height="32"
              className="size-8 rounded-full object-cover"
            />
          }
        >
          {(close) => (
            <>
              <p>Demo workspace</p>
              <button
                type="button"
                onClick={() => {
                  onScope('Browser')
                  close()
                }}
              >
                <Folder size={16} />
                All assets
              </button>
              <button
                type="button"
                onClick={() => {
                  onScope('Favorites')
                  close()
                }}
              >
                <Star size={16} />
                Favorites
              </button>
              <button
                type="button"
                onClick={() => {
                  onScope('Local imports')
                  close()
                }}
              >
                <Upload size={16} />
                Local imports
              </button>
              <Link to="/login">Sign-in demo</Link>
            </>
          )}
        </Menu>
      </div>
      {importing && (
        <Dialog title="Import local files" onClose={() => setImporting(false)}>
          <div className="space-y-4 p-5 text-sm">
            <p className="text-content-secondary">
              Files stay in this tab and are not uploaded. Leaving the library or reloading clears
              local files and favorites.
            </p>
            <label
              className={buttonVariants({
                className: 'relative focus-within:outline-2 focus-within:outline-oxide',
              })}
            >
              <Upload size={15} />
              Choose files
              <input
                type="file"
                multiple
                className="sr-only"
                onChange={(event) => {
                  const files = Array.from(event.target.files ?? [])
                  if (files.length) {
                    onImport(files)
                    setImporting(false)
                  }
                }}
              />
            </label>
          </div>
        </Dialog>
      )}
    </header>
  )
}
