import { memo } from 'react'
import { FILTERS } from '../lib/todos'

function EmptyState({ filter }) {
  const copy = {
    [FILTERS.ALL]: {
      icon: '🌱',
      title: 'No tasks yet',
      sub: 'Add your first task above to get started.',
    },
    [FILTERS.ACTIVE]: {
      icon: '🎉',
      title: 'All done!',
      sub: 'Nothing left on the list. Enjoy the break.',
    },
    [FILTERS.COMPLETED]: {
      icon: '🪄',
      title: 'Nothing finished yet',
      sub: 'Check off a task and it will show up here.',
    },
  }[filter]

  return (
    <div className="empty-state" role="status">
      <div className="empty-state__icon" aria-hidden="true">
        {copy.icon}
      </div>
      <p className="empty-state__title">{copy.title}</p>
      <p className="empty-state__sub">{copy.sub}</p>
    </div>
  )
}

export default memo(EmptyState)
