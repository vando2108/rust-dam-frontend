import { ChevronDown, ChevronUp, RotateCcw, SlidersHorizontal } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { type Asset, categories, statuses } from './library'

interface FilterPanelProps {
  assets: Asset[]
  excluded: string[]
  onChange: (excluded: string[]) => void
}

const visibleTypes = 8

function FilterGroup({
  assets,
  excluded,
  onChange,
  field,
}: FilterPanelProps & { field: 'category' | 'status' }) {
  const [expanded, setExpanded] = useState(false)
  const typeFilter = field === 'category'
  const options: readonly string[] = typeFilter ? categories : statuses
  const groupTitle = typeFilter ? 'Asset type' : 'Processing status'
  const all = useRef<HTMLInputElement>(null)
  const disabled = options.filter((option) => excluded.includes(option))
  const counts = new Map<string, number>()
  for (const asset of assets) {
    const key = asset[field]
    counts.set(key, (counts.get(key) ?? 0) + 1)
  }

  useEffect(() => {
    if (all.current)
      all.current.indeterminate = disabled.length > 0 && disabled.length < options.length
  }, [disabled.length, options.length])

  return (
    <fieldset className="dam-filter-group">
      <legend className="sr-only">{groupTitle}</legend>
      <label className="dam-filter-heading">
        <input
          type="checkbox"
          ref={all}
          aria-label={typeFilter ? 'All asset types' : 'All statuses'}
          checked={!disabled.length}
          onChange={() => {
            const other = excluded.filter((option) => !options.includes(option))
            onChange(disabled.length ? other : [...other, ...options])
          }}
        />
        {groupTitle}
      </label>
      {(expanded ? options : options.slice(0, visibleTypes)).map((name) => (
        <label className="dam-filter" key={name}>
          <input
            type="checkbox"
            checked={!excluded.includes(name)}
            onChange={(event) =>
              onChange(
                event.target.checked
                  ? excluded.filter((value) => value !== name)
                  : [...excluded, name],
              )
            }
          />
          {!typeFilter && <span aria-hidden="true" className="dam-dot" data-status={name} />}
          {name}
          <span aria-hidden="true" className="dam-filter-count">
            {counts.get(name) ?? 0}
          </span>
        </label>
      ))}
      {options.length > visibleTypes && (
        <button
          className="dam-more"
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          {expanded ? 'Show fewer' : `Show ${options.length - visibleTypes} more`}
        </button>
      )}
    </fieldset>
  )
}

export function FilterPanel(props: FilterPanelProps) {
  return (
    <div className="dam-panel dam-filters">
      <div className="dam-filters-title">
        <h2>
          <SlidersHorizontal size={16} /> Filters
        </h2>
        <button
          type="button"
          aria-label="Reset filters"
          title="Reset filters"
          disabled={!props.excluded.length}
          onClick={() => props.onChange([])}
        >
          <RotateCcw size={13} /> Reset
        </button>
      </div>
      <FilterGroup {...props} field="category" />
      <FilterGroup {...props} field="status" />
    </div>
  )
}
