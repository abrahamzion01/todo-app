import { useState } from 'react'
import { addTodoToList, FILTERS, SAMPLE_TODOS } from './lib/todos'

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

function App() {
  const [todos, setTodos] = useState(SAMPLE_TODOS)

  function handleAdd(text) {
    const nextTodos = addTodoToList(todos, text)
    const shouldReset = nextTodos.length > todos.length
    if (shouldReset) setTodos(nextTodos)
    return shouldReset
  }

  return (
    <main className="app">
      <header className="app__header">
        <h1 className="app__title">Today&apos;s Tasks</h1>
        <p className="app__tagline">A simple React to-do list</p>
      </header>

      <section className="app__body">
        <TodoForm onAdd={handleAdd} />

        <h2 className="app__list-heading">Your tasks</h2>
        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className="todo-item">
              <span className="todo-item__text">{todo.text}</span>
            </li>
          ))}
        </ul>
        <p className="app__hint">
          Showing {todos.length} task{todos.length === 1 ? '' : 's'} from the
          “{FILTERS.ALL}” filter.
        </p>
      </section>
    </main>
  )
}

export default App
