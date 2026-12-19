import { useCallback, useEffect, useState } from 'react'
import {
  addTodoToList,
  clearCompleted,
  loadTodos,
  removeTodo,
  saveTodos,
  toggleTodo as toggleHelper,
  updateTodoText,
} from '../lib/todos'

/**
 * Centralises every piece of task state for the app:
 * the list itself, which task is being edited, and all the actions
 * that mutate them. Components receive plain functions and stay dumb.
 *
 * Every action is wrapped in `useCallback` so that memoized children
 * do not re-render when a parent re-renders for an unrelated reason.
 */
export default function useTodos() {
  const [todos, setTodos] = useState(loadTodos)
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    saveTodos(todos)
  }, [todos])

  const addTodo = useCallback((text) => {
    setTodos((current) => addTodoToList(current, text))
  }, [])

  const handleToggle = useCallback((id) => {
    setTodos((current) => toggleHelper(current, id))
  }, [])

  const deleteTodo = useCallback((id) => {
    setTodos((current) => removeTodo(current, id))
  }, [])

  const startEdit = useCallback((id) => {
    setEditingId(id)
  }, [])

  const saveEdit = useCallback((id, text) => {
    setTodos((current) => updateTodoText(current, id, text))
    setEditingId(null)
  }, [])

  const cancelEdit = useCallback(() => {
    setEditingId(null)
  }, [])

  const handleClearCompleted = useCallback(() => {
    setTodos((current) => clearCompleted(current))
  }, [])

  return {
    todos,
    editingId,
    addTodo,
    toggleTodo: handleToggle,
    deleteTodo,
    startEdit,
    saveEdit,
    cancelEdit,
    clearCompleted: handleClearCompleted,
  }
}
