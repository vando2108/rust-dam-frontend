import { useEffect, useRef, useState } from 'react'
import { AssetDialog } from './asset-dialog'
import { AssetResults } from './asset-results'
import { Dialog } from './controls'
import { FilterPanel } from './filter-panel'
import { FolderBrowser } from './folder-browser'
import {
  type Asset,
  inFolder,
  type Layout,
  localAsset,
  type Scope,
  type Sort,
  sampleAssets,
  sortAssets,
  statuses,
} from './library'
import { LibraryToolbar, Pagination, pageSize } from './library-toolbar'
import { WorkspaceHeader } from './workspace-header'
import './dam.css'

interface Query {
  scope: Scope
  folder: string
  search: string
  excluded: string[]
  sort: Sort
}

const initialQuery: Query = {
  scope: 'Browser',
  folder: '',
  search: '',
  excluded: [],
  sort: 'Library order',
}
type Sidebar = 'folders' | 'filters'

export function Workspace() {
  const [imports, setImports] = useState<Asset[]>([])
  const [favorites, setFavorites] = useState(new Set<string>())
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [query, setQuery] = useState(initialQuery)
  const [pageIndex, setPageIndex] = useState(0)
  const [layout, setLayout] = useState<Layout>('gallery')
  const [panels, setPanels] = useState({ folders: true, filters: true })
  const [drawer, setDrawer] = useState<Sidebar | null>(null)
  const input = useRef<HTMLInputElement>(null)
  const scroller = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const title = document.title
    document.title = 'Asset library · OxideDAM'
    function shortcut(event: KeyboardEvent) {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === 'k' &&
        !document.querySelector('dialog[open]')
      ) {
        event.preventDefault()
        input.current?.focus()
      }
    }
    window.addEventListener('keydown', shortcut)
    return () => {
      document.title = title
      window.removeEventListener('keydown', shortcut)
    }
  }, [])

  const assets = [...imports, ...sampleAssets]
  const { scope, folder, search, excluded, sort } = query
  const term = search.trim().toLowerCase()
  const scoped = assets.filter((asset) => {
    if (scope === 'Favorites') return favorites.has(asset.id)
    if (scope === 'Local imports') return !!asset.file
    return true
  })
  const matches = scoped.filter(
    (asset) =>
      inFolder(asset, folder) &&
      [asset.name, asset.category, asset.format, asset.folder].some((value) =>
        value.toLowerCase().includes(term),
      ),
  )
  const filtered = sortAssets(
    matches.filter(
      (asset) => !excluded.includes(asset.category) && !excluded.includes(asset.status),
    ),
    sort,
  )
  const page = Math.min(pageIndex, Math.max(0, Math.ceil(filtered.length / pageSize) - 1))
  const visible = filtered.slice(page * pageSize, (page + 1) * pageSize)
  const selectedIndex = filtered.findIndex((asset) => asset.id === selectedId)
  const selected = filtered[selectedIndex]

  function goToPage(index: number) {
    setPageIndex(index)
    if (scroller.current) scroller.current.scrollTop = 0
  }

  function update(patch: Partial<Query>) {
    setQuery((current) => ({ ...current, ...patch }))
    goToPage(0)
  }

  function selectScope(scope: Scope) {
    update({ ...initialQuery, scope })
    setDrawer(null)
  }

  function toggleFavorite(id: string) {
    const next = new Set(favorites)
    if (!next.delete(id)) next.add(id)
    setFavorites(next)
    if (scope === 'Favorites' && selectedId === id) setSelectedId(null)
  }

  function togglePanel(side: Sidebar) {
    if (window.matchMedia('(min-width: 1024px)').matches) {
      setPanels((current) => ({ ...current, [side]: !current[side] }))
    } else {
      setDrawer(side)
    }
  }

  function stepTo(index: number) {
    const nextPage = Math.floor(index / pageSize)
    if (nextPage !== page) goToPage(nextPage)
    setSelectedId(filtered[index].id)
  }

  const browser = (
    <FolderBrowser
      assets={scoped}
      scope={scope}
      folder={folder}
      onScope={selectScope}
      onFolder={(value) => {
        update({ folder: value })
        setDrawer(null)
      }}
    />
  )
  const filters = (
    <FilterPanel
      assets={matches}
      excluded={excluded}
      onChange={(value) => update({ excluded: value })}
    />
  )

  return (
    <div className="dam" data-layout={layout}>
      <WorkspaceHeader
        assets={assets}
        input={input}
        search={search}
        onSearch={(value) => update({ search: value })}
        onBrowse={() => togglePanel('folders')}
        onScope={selectScope}
        onStatus={(status) => {
          update({ ...initialQuery, excluded: statuses.filter((value) => value !== status) })
        }}
        onImport={(files) => {
          const added = files.map((file, index) =>
            localAsset(file, `local-${imports.length + index}`),
          )
          setImports([...added, ...imports])
          selectScope('Local imports')
        }}
      />
      <div className="flex min-h-0">
        {panels.folders && (
          <aside aria-label="Folders" className="dam-sidebar dam-left">
            {browser}
          </aside>
        )}
        <main className="flex min-w-0 flex-1 flex-col">
          <LibraryToolbar
            scope={scope}
            folder={folder}
            layout={layout}
            sort={sort}
            total={filtered.length}
            filters={excluded.length}
            onLayout={(value) => {
              setLayout(value)
              if (scroller.current) scroller.current.scrollTop = 0
            }}
            onSort={(value) => update({ sort: value })}
            onFilters={() => togglePanel('filters')}
            onReset={() => selectScope('Browser')}
          />
          <div className="dam-scroll" ref={scroller}>
            <AssetResults
              assets={visible}
              favorites={favorites}
              layout={layout}
              onOpen={setSelectedId}
              onFavorite={toggleFavorite}
              onReset={() => selectScope('Browser')}
            />
          </div>
          <Pagination page={page} total={filtered.length} onPage={goToPage} />
        </main>
        {panels.filters && (
          <aside aria-label="Filters" className="dam-sidebar dam-right">
            {filters}
          </aside>
        )}
      </div>
      {drawer && (
        <Dialog
          side={drawer === 'folders' ? 'left' : 'right'}
          title={drawer === 'folders' ? 'Folders' : 'Filters'}
          onClose={() => setDrawer(null)}
        >
          {drawer === 'folders' ? browser : filters}
        </Dialog>
      )}
      {selected && (
        <AssetDialog
          asset={selected}
          favorite={favorites.has(selected.id)}
          onToggle={() => toggleFavorite(selected.id)}
          onPrevious={selectedIndex > 0 ? () => stepTo(selectedIndex - 1) : undefined}
          onNext={selectedIndex < filtered.length - 1 ? () => stepTo(selectedIndex + 1) : undefined}
          onClose={() => setSelectedId(null)}
        />
      )}
    </div>
  )
}
