import { useState } from 'react'
import {
  FILTERS,
  getActiveCount,
  getVisibleTodos,
  hasCompleted,
} from './lib/todos'
import useTodos from './hooks/useTodos'
import './App.css'

const FILTER_LABELS = [
  { value: FILTERS.ALL, label: 'All' },
  { value: FILTERS.ACTIVE, label: 'Active' },
  { value: FILTERS.COMPLETED, label: 'Completed' },
]

function TodoForm({ onAdd }) {
  const [draft, setDraft] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (!draft.trim()) {
      setError('Please enter a task before adding.')
      return
    }
    const next = onAdd(draft)
    if (next) {
      setDraft('')
      setError('')
    }
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit} noValidate>
      <label className="todo-form__label" htmlFor="new-todo">
        What needs doing?
      </label>
      <div className="todo-form__row">
        <input
          id="new-todo"
          className="todo-form__input"
          type="text"
          value={draft}
          onChange={(event) => {
            setDraft(event.target.value)
            if (error) setError('')
          }}
          placeholder="e.g. Water the houseplants"
          autoComplete="off"
          autoFocus
          aria-invalid={Boolean(error)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setDraft('')
          }}
        />
        <button className="todo-form__submit" type="submit">
          Add task
        </button>
      </div>
      {error && (
        <p className="todo-form__error" role="alert">
          {error}
        </p>
      )}
    </form>
  )
}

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

function TodoEditor({ initial, onSave, onCancel }) {
  const [draft, setDraft] = useState(initial)

  function handleSubmit(event) {
    event.preventDefault()
    onSave(draft)
  }

  return (
    <form className="todo-item__editor" onSubmit={handleSubmit}>
      <input
        className="todo-item__edit-input"
        type="text"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        aria-label="Edit task text"
        autoFocus
        onKeyDown={(event) => {
          if (event.key === 'Escape') onCancel()
        }}
      />
      <div className="todo-item__edit-actions">
        <button type="submit">Save</button>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  )
}

function TodoItem({ todo, isEditing, onToggle, onDelete, onStartEdit, onSaveEdit, onCancelEdit }) {
  if (isEditing) {
    return (
      <li className="todo-item todo-item--editing">
        <TodoEditor
          initial={todo.text}
          onSave={(text) => onSaveEdit(todo.id, text)}
          onCancel={onCancelEdit}
        />
      </li>
    )
  }

  return (
    <li
      className={
        todo.completed ? 'todo-item todo-item--completed' : 'todo-item'
      }
    >
      <label className="todo-item__check">
        <input
          type="checkbox"
          checked={todo.completed}
          aria-label={todo.text}
          onChange={() => onToggle(todo.id)}
        />
        <span className="todo-item__text">{todo.text}</span>
      </label>
      <div className="todo-item__actions">
        <button
          className="todo-item__edit"
          type="button"
          aria-label={`Edit “${todo.text}”`}
          onClick={() => onStartEdit(todo.id)}
        >
          Edit
        </button>
        <button
          className="todo-item__delete"
          type="button"
          aria-label={`Delete “${todo.text}”`}
          onClick={() => onDelete(todo.id)}
        >
          Delete
        </button>
      </div>
    </li>
  )
}

function TodoList({ todos, editingId, onToggle, onDelete, onStartEdit, onSaveEdit, onCancelEdit }) {
  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          isEditing={todo.id === editingId}
          onToggle={onToggle}
          onDelete={onDelete}
          onStartEdit={onStartEdit}
          onSaveEdit={onSaveEdit}
          onCancelEdit={onCancelEdit}
        />
      ))}
    </ul>
  )
}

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

function App() {
  const [filter, setFilter] = useState(FILTERS.ALL)
  const {
    todos,
    editingId,
    addTodo,
    toggleTodo,
    deleteTodo,
    startEdit,
    saveEdit,
    cancelEdit,
    clearCompleted,
  } = useTodos()

  const remaining = getActiveCount(todos)
  const visibleTodos = getVisibleTodos(todos, filter)
  const filterLabel = FILTER_LABELS.find(({ value }) => value === filter).label

  return (
    <main className="app">
      <header className="app__header">
        <h1 className="app__title">Today&apos;s Tasks</h1>
        <p className="app__tagline">A simple React to-do list</p>
      </header>

      <section className="app__body">
        <TodoForm onAdd={addTodo} />

        <div className="app__list-heading">
          <h2>Your tasks</h2>
        </div>

        <FilterBar active={filter} onChange={setFilter} />

        {visibleTodos.length > 0 ? (
          <TodoList
            todos={visibleTodos}
            editingId={editingId}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onStartEdit={startEdit}
            onSaveEdit={saveEdit}
            onCancelEdit={cancelEdit}
          />
        ) : (
          <EmptyState filter={filter} />
        )}

        <StatusBar
          remaining={remaining}
          canClear={hasCompleted(todos)}
          onClearCompleted={clearCompleted}
        />

        <p className="app__hint">
          {visibleTodos.length} task{visibleTodos.length === 1 ? '' : 's'} in
          “{filterLabel}” of {todos.length} total.
        </p>
        <p className="visually-hidden" aria-live="polite">
          {remaining} {remaining === 1 ? 'task' : 'tasks'} remaining.
        </p>
      </section>
    </main>
  )
}

export default App
