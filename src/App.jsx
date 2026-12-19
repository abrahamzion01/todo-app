import { useState } from 'react'
import { FILTERS, SAMPLE_TODOS } from './lib/todos'

function App() {
  const [todos] = useState(SAMPLE_TODOS)

  return (
    <main className="app">
      <header className="app__header">
        <h1 className="app__title">Today&apos;s Tasks</h1>
        <p className="app__tagline">A simple React to-do list</p>
      </header>

      <section className="app__body">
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
