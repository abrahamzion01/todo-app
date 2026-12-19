import { memo, useState } from 'react'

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

export default memo(function TodoItem({
  todo,
  isEditing,
  onToggle,
  onDelete,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
}) {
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
})

