import {
  ArrowDownWideNarrow,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Grid2X2,
  Grid3X3,
  List,
  SlidersHorizontal,
} from 'lucide-react'
import { Menu } from './controls'
import type { Layout, Scope, Sort } from './library'

const sorts: Sort[] = ['Library order', 'Name A–Z', 'Name Z–A', 'File type', 'Status']
const views = [
  { value: 'gallery', label: 'Gallery view', icon: Grid2X2 },
  { value: 'compact', label: 'Compact view', icon: Grid3X3 },
  { value: 'list', label: 'List view', icon: List },
] as const
export const pageSize = 50

interface ToolbarProps {
  scope: Scope
  folder: string
  layout: Layout
  sort: Sort
  total: number
  filters: number
  onLayout: (layout: Layout) => void
  onSort: (sort: Sort) => void
  onFilters: () => void
  onReset: () => void
}

export function LibraryToolbar({
  scope,
  folder,
  layout,
  sort,
  total,
  filters,
  onLayout,
  onSort,
  onFilters,
  onReset,
}: ToolbarProps) {
  const title = folder.split('/').pop() || (scope === 'Browser' ? 'All assets' : scope)
  return (
    <div className="dam-toolbar">
      <div className="dam-title">
        {folder && (
          <button
            type="button"
            className="dam-control"
            aria-label="Back to all assets"
            onClick={onReset}
          >
            <ChevronLeft size={18} />
          </button>
        )}
        <h1 className="truncate" title={folder || title}>
          {title}
        </h1>
        <span className="dam-count" aria-live="polite">
          {total}
          <span className="sr-only"> assets</span>
        </span>
      </div>
      <div className="dam-tools">
        <Menu
          label="Sort assets"
          className="dam-sort"
          trigger={
            <>
              <ArrowDownWideNarrow size={16} />
              <span>{sort === 'Library order' ? 'Sort' : sort}</span>
              <ChevronDown size={13} />
            </>
          }
        >
          {(close) => (
            <>
              <p>Sort by</p>
              {sorts.map((value) => (
                <button
                  type="button"
                  key={value}
                  aria-pressed={sort === value}
                  onClick={() => {
                    onSort(value)
                    close()
                  }}
                >
                  {value}
                  {sort === value && <Check className="ml-auto" size={14} />}
                </button>
              ))}
            </>
          )}
        </Menu>
        <div className="dam-views">
          {views.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              type="button"
              aria-label={label}
              title={label}
              aria-pressed={layout === value}
              onClick={() => onLayout(value)}
            >
              <Icon size={16} />
            </button>
          ))}
        </div>
        <button
          type="button"
          className="dam-control dam-filters-trigger"
          title="Toggle filters"
          aria-label={`Filter assets (${filters} applied)`}
          onClick={onFilters}
        >
          <SlidersHorizontal size={15} />
          <span>Filters</span>
          {filters > 0 && <strong>{filters}</strong>}
        </button>
      </div>
    </div>
  )
}

export function Pagination({
  page,
  total,
  onPage,
}: {
  page: number
  total: number
  onPage: (index: number) => void
}) {
  const pages = Math.ceil(total / pageSize)
  if (!pages) return null
  return (
    <nav aria-label="Asset pages" className="dam-pagination">
      <span aria-live="polite">
        {page * pageSize + 1}–{Math.min((page + 1) * pageSize, total)} of {total}{' '}
        {total === 1 ? 'asset' : 'assets'}
      </span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="dam-control"
          disabled={!page}
          aria-label="Previous page"
          onClick={() => onPage(page - 1)}
        >
          <ChevronLeft size={16} />
        </button>
        <span>
          {page + 1} / {pages}
        </span>
        <button
          type="button"
          className="dam-control"
          disabled={page + 1 >= pages}
          aria-label="Next page"
          onClick={() => onPage(page + 1)}
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </nav>
  )
}
