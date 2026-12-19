import { useMemo, useState } from 'react'
import { FILTER_LABELS, FILTERS, getActiveCount, getVisibleTodos, hasCompleted } from './lib/todos'
import useTodos from './hooks/useTodos'
import EmptyState from './components/EmptyState'
import FilterBar from './components/FilterBar'
import StatusBar from './components/StatusBar'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import './App.css'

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

  const remaining = useMemo(() => getActiveCount(todos), [todos])
  const visibleTodos = useMemo(() => getVisibleTodos(todos, filter), [todos, filter])
  const filterLabel = useMemo(
    () => FILTER_LABELS.find(({ value }) => value === filter).label,
    [filter],
  )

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
