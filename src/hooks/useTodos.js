import { useEffect, useState } from 'react'
import {
  addTodoToList,
  clearCompleted,
  loadTodos,
  removeTodo,
  saveTodos,
  toggleTodo,
  updateTodoText,
} from '../lib/todos'

/**
 * Centralises every piece of task state for the app:
 * the list itself, which task is being edited, and all the actions
 * that mutate them. Components receive plain functions and stay dumb.
 */
export default function useTodos() {
  const [todos, setTodos] = useState(loadTodos)
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    saveTodos(todos)
  }, [todos])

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

  function handleClearCompleted() {
    setTodos((current) => clearCompleted(current))
  }

  return {
    todos,
    editingId,
    addTodo: handleAdd,
    toggleTodo: handleToggle,
    deleteTodo: handleDelete,
    startEdit: handleStartEdit,
    saveEdit: handleSaveEdit,
    cancelEdit: handleCancelEdit,
    clearCompleted: handleClearCompleted,
  }
}
