/**
 * Filter options used throughout the app.
 * A task can be shown as "all", "active", or "completed".
 */
export const FILTERS = Object.freeze({
  ALL: 'all',
  ACTIVE: 'active',
  COMPLETED: 'completed',
})

/** Human-readable labels for each filter, in display order. */
export const FILTER_LABELS = [
  { value: FILTERS.ALL, label: 'All' },
  { value: FILTERS.ACTIVE, label: 'Active' },
  { value: FILTERS.COMPLETED, label: 'Completed' },
]

/**
 * Generates a unique identifier for a task.
 * Falls back to a timestamp + random suffix in older environments.
 */
export function createId() {
  return typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `todo-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

/**
 * Builds a new task object from user-provided text.
 * Whitespace is normalised so "  Buy milk  " becomes "Buy milk".
 */
export function createTodo(text) {
  return {
    id: createId(),
    text: text.trim().replace(/\s+/g, ' '),
    completed: false,
    createdAt: Date.now(),
  }
}

/** Adds a new task to the front of the list (newest first). */
export function addTodoToList(todos, text) {
  const clean = text.trim()
  if (!clean) return todos
  return [createTodo(clean), ...todos]
}

/** Replaces the text of a single task, keeping everything else intact. */
export function updateTodoText(todos, id, text) {
  const clean = text.trim()
  if (!clean) return todos
  return todos.map((todo) => (todo.id === id ? { ...todo, text: clean } : todo))
}

/** Flips the `completed` flag of one task. */
export function toggleTodo(todos, id) {
  return todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo,
  )
}

/** Removes one task from the list. */
export function removeTodo(todos, id) {
  return todos.filter((todo) => todo.id !== id)
}

/** Removes every completed task at once. */
export function clearCompleted(todos) {
  return todos.filter((todo) => !todo.completed)
}

/** Returns only the tasks that match the active filter. */
export function getVisibleTodos(todos, filter) {
  switch (filter) {
    case FILTERS.ACTIVE:
      return todos.filter((todo) => !todo.completed)
    case FILTERS.COMPLETED:
      return todos.filter((todo) => todo.completed)
    default:
      return todos
  }
}

/** Count of tasks that still need doing. */
export function getActiveCount(todos) {
  return todos.filter((todo) => !todo.completed).length
}

/** Whether the list has any completed tasks. */
export function hasCompleted(todos) {
  return todos.some((todo) => todo.completed)
}

/** LocalStorage key under which the task list is persisted. */
export const STORAGE_KEY = 'react-todo-app:tasks'

/**
 * Loads a previously saved task list, or the sample list on first run.
 * Falls back to the sample list if the saved data is missing or malformed.
 */
export function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return SAMPLE_TODOS
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return SAMPLE_TODOS
    return parsed.filter(
      (todo) =>
        todo && typeof todo.id === 'string' && typeof todo.text === 'string',
    )
  } catch {
    return SAMPLE_TODOS
  }
}

/** Persists the task list to LocalStorage. */
export function saveTodos(todos) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  } catch {
    // Storage may be unavailable (e.g. private mode); the app keeps working
    // in memory and simply skips persistence for this change.
  }
}

/** A small set of tasks so the app never opens on a blank screen. */
export const SAMPLE_TODOS = [
  'Buy groceries for the week',
  'Reply to Sarah’s email',
  'Book dentist appointment',
  'Review pull requests on GitHub',
  'Water the houseplants',
].map((text) => createTodo(text))
