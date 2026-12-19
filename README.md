# React Todo App

[![CI](https://github.com/abrahamzion01/todo-app/actions/workflows/ci.yml/badge.svg)](https://github.com/abrahamzion01/todo-app/actions/workflows/ci.yml)
[![Deployed on Vercel](https://img.shields.io/badge/vercel-deployed-000?logo=vercel&style=flat-square)](https://todo-app-zion-8e4a.vercel.app)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square)](LICENSE)

A small, polished to-do list built with **React** (via Vite) that demonstrates the
core ideas of component-based front-end development: components, props, state,
hooks, and pure helper modules.

## Features

- ✅ **Add tasks** with a controlled form (Enter or the **Add task** button)
- ✏️ **Edit tasks** in place (Enter saves, `Escape` cancels)
- 🗑️ **Delete tasks** individually or clear all completed at once
- ✔️ **Toggle completion** with custom-styled checkboxes
- 🔍 **Filter** between All / Active / Completed
- 💾 **Persist** your list to `localStorage` across sessions
- 🎨 Light & dark theme that follows your system preference
- ♿ Keyboard-friendly with screen-reader live-region announcements
- 📱 Responsive layout for mobile and desktop

## Getting started

```bash
npm install     # install dependencies
npm run dev     # start the dev server (http://localhost:5173)
npm run build   # production build to dist/
npm run preview # preview the production build
npm run lint    # run oxlint
```

Requires Node.js 20+.

## Live demo

The app is deployed to Vercel and open to anyone:

- **https://todo-app-zion-8e4a.vercel.app**
- Source: https://github.com/abrahamzion01/todo-app

Every push to `main` is automatically built and deployed via Vercel's Git
integration (repository <abrahamzion01/todo-app> → project `todo-app` under the
`zion` team). Deployment settings live in [`vercel.json`](./vercel.json)
(framework: `vite`, clean URLs, cache headers for hashed assets, and base
security headers).

## How the app is organised

```
src/
├── App.jsx                 # top-level composition of the UI
├── App.css                 # component styles (theme, layout, states)
├── index.css               # global resets and utilities
├── components/
│   ├── EmptyState.jsx      # tailored message when a filter is empty
│   ├── FilterBar.jsx       # All / Active / Completed tabs
│   ├── StatusBar.jsx       # items-left count + clear completed
│   ├── TodoForm.jsx        # controlled input for adding tasks
│   ├── TodoItem.jsx        # single task: toggle, edit, delete
│   └── TodoList.jsx        # renders the filtered list of items
├── hooks/
│   └── useTodos.js         # centralises task state and mutations
└── lib/
    └── todos.js            # pure, testable data helpers + filter config
```

## React concepts showcased

| Concept | Where |
| --- | --- |
| **Function components** | every `.jsx` file exports a component |
| **Props** | data and callbacks flow down from `App` into presentational components |
| **`useState`** | local UI state: form drafts, active filter, edit drafts |
| **Lifting state up** | the task list lives in `useTodos` and is shared by all children |
| **Custom hooks** | `useTodos` bundles state + effects + actions for reuse |
| **`useEffect`** | auto-saves the list whenever it changes |
| **Pure helpers** | `lib/todos.js` keeps mutations free of side effects, so they are trivial to test |
| **Controlled inputs** | both the add form and the in-place editor are controlled |

## Roadmap / possible next steps

- Add a “mark all complete” toggle and due dates.
- Drag-and-drop reordering.
- Undo/redo via a small history stack.
- Convert to TypeScript and add unit tests for `lib/todos.js`.

## License

MIT
