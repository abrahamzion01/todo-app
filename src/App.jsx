import { useState } from 'react'
import {
  addTodoToList,
  FILTERS,
  removeTodo,
  SAMPLE_TODOS,
  toggleTodo,
  updateTodoText,
} from './lib/todos'

function TodoForm({ onAdd }) {
  const [draft, setDraft] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const next = onAdd(draft)
    if (next) setDraft('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <label className="todo-form__label" htmlFor="new-todo">
        What needs doing?
      </label>
      <div className="todo-form__row">
        <input
          id="new-todo"
          className="todo-form__input"
          type="text"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="e.g. Water the houseplants"
          autoComplete="off"
          autoFocus
        />
        <button className="todo-form__submit" type="submit">
          Add task
        </button>
      </div>
    </form>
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
    <li className="todo-item">
      <label className="todo-item__check">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span className="todo-item__text" aria-label={todo.text}>
          {todo.text}
        </span>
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

function App() {
  const [todos, setTodos] = useState(SAMPLE_TODOS)
  const [editingId, setEditingId] = useState(null)

  function handleAdd(text) {
    const nextTodos = addTodoToList(todos, text)
    const shouldReset = nextTodos.length > todos.length
    if (shouldReset) setTodos(nextTodos)
    return shouldReset
  }

  function handleToggle(id) {
    setTodos((current) => toggleTodo(current, id))
  }

  function handleDelete(id) {
    setTodos((current) => removeTodo(current, id))
  }

  function handleStartEdit(id) {
    setEditingId(id)
  }

  function handleSaveEdit(id, text) {
    setTodos((current) => updateTodoText(current, id, text))
    setEditingId(null)
  }

  function handleCancelEdit() {
    setEditingId(null)
  }

  const remaining = todos.filter((todo) => !todo.completed).length

  return (
    <main className="app">
      <header className="app__header">
        <h1 className="app__title">Today&apos;s Tasks</h1>
        <p className="app__tagline">A simple React to-do list</p>
      </header>

      <section className="app__body">
        <TodoForm onAdd={handleAdd} />

        <div className="app__list-heading">
          <h2>Your tasks</h2>
          <span className="app__count">{remaining} left</span>
        </div>

        <TodoList
          todos={todos}
          editingId={editingId}
          onToggle={handleToggle}
          onDelete={handleDelete}
          onStartEdit={handleStartEdit}
          onSaveEdit={handleSaveEdit}
          onCancelEdit={handleCancelEdit}
        />

        <p className="app__hint">
          Showing {todos.length} task{todos.length === 1 ? '' : 's'} from the
          “{FILTERS.ALL}” filter.
        </p>
      </section>
    </main>
  )
}

export default App
