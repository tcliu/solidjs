import { atom, onMount } from 'nanostores'

const storageKey = 'counter-value'

const readStoredCount = () => {
  if (typeof window === 'undefined') {
    return 0
  }

  const savedCount = window.localStorage.getItem(storageKey)
  const parsedCount = savedCount === null ? Number.NaN : Number(savedCount)

  return Number.isFinite(parsedCount) ? parsedCount : 0
}

export const $count = atom(readStoredCount())

onMount($count, () => {
  $count.set(readStoredCount())

  const unlisten = $count.listen((value) => {
    window.localStorage.setItem(storageKey, String(value))
  })

  return () => {
    unlisten()
  }
})

export const increment = () => {
  $count.set($count.get() + 1)
}

export const decrement = () => {
  $count.set($count.get() - 1)
}

export const reset = () => {
  $count.set(0)
}
