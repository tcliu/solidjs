import { useStore } from '@nanostores/solid'
import { $count, decrement, increment, reset } from './store/counter'

function App() {
  const count = useStore($count)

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
          <button type="button" class="button button-secondary" onClick={reset} aria-label="Reset counter">
            Reset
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
