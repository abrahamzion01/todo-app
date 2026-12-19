import { useState } from 'react'

export default function TodoForm({ onAdd }) {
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
