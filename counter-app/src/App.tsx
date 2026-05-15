import { createEffect, createSignal, onMount } from 'solid-js'

function App() {
  const storageKey = 'counter-value'
  const [count, setCount] = createSignal(0)
  let storageReady = false

  onMount(() => {
    const savedCount = window.localStorage.getItem(storageKey)
    const parsedCount = savedCount === null ? Number.NaN : Number(savedCount)

    if (Number.isFinite(parsedCount)) {
      setCount(parsedCount)
    }

    storageReady = true
  })

  createEffect(() => {
    if (!storageReady) {
      return
    }

    window.localStorage.setItem(storageKey, String(count()))
  })

  const increment = () => {
    setCount((value) => value + 1)
  }

  const decrement = () => {
    setCount((value) => value - 1)
  }

  return (
    <main class="app-shell">
      <section class="counter-card">
        <div class="heading">
          <p class="eyebrow">Counter</p>
          <h1>Minimal Tracker</h1>
        </div>

        <input
          class="counter-display"
          value={count()}
          readOnly
          aria-label="Current counter value"
        />

        <div class="actions">
          <button type="button" class="button button-secondary" onClick={decrement} aria-label="Decrement counter">
            -
          </button>
          <button type="button" class="button button-primary" onClick={increment} aria-label="Increment counter">
            +
          </button>
        </div>
      </section>
    </main>
  )
}

export default App
