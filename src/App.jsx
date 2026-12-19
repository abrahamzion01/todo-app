function App() {
  return (
    <main className="app">
      <header className="app__header">
        <h1 className="app__title">Today&apos;s Tasks</h1>
        <p className="app__tagline">A simple React to-do list</p>
      </header>
      <section className="app__body" aria-live="polite">
        <p>Loading tasks…</p>
      </section>
    </main>
  )
}

export default App
