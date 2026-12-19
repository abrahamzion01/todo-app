import { memo } from 'react'

function StatusBar({ remaining, canClear, onClearCompleted }) {
  return (
    <footer className="status-bar">
      <span className="status-bar__count">
        {remaining} {remaining === 1 ? 'item' : 'items'} left
      </span>
      <button
        className="status-bar__clear"
        type="button"
        disabled={!canClear}
        onClick={onClearCompleted}
      >
        Clear completed
      </button>
    </footer>
  )
}

export default memo(StatusBar)
