import { memo } from 'react'
import { FILTER_LABELS } from '../lib/todos'

function FilterBar({ active, onChange }) {
  return (
    <div className="filter-bar" role="group" aria-label="Filter tasks">
      {FILTER_LABELS.map(({ value, label }) => (
        <button
          key={value}
          className="filter-bar__button"
          type="button"
          aria-pressed={active === value}
          onClick={() => onChange(value)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

export default memo(FilterBar)
