const prefix = 'filmcheck-demo-'

export function createStoredState<T>(name: string, initial: T, isValid: (value: unknown) => value is T) {
  const key = prefix + name
  const listeners = new Set<() => void>()
  let lastValue: string | null | undefined
  let snapshot = initial

  function getSnapshot() {
    try {
      const value = window.localStorage.getItem(key)
      if (value !== lastValue) {
        lastValue = value
        snapshot = initial
        const parsed: unknown = value === null ? null : JSON.parse(value)
        if (isValid(parsed)) snapshot = parsed
      }
    } catch {
      // Keep the in-memory state when storage is unavailable.
    }
    return snapshot
  }

  function subscribe(listener: () => void) {
    listeners.add(listener)
    function onStorage(event: StorageEvent) {
      if (event.key === key || event.key === null) listener()
    }
    window.addEventListener('storage', onStorage)
    return () => {
      listeners.delete(listener)
      window.removeEventListener('storage', onStorage)
    }
  }

  function update(change: (current: T) => T) {
    snapshot = change(getSnapshot())
    try {
      const value = JSON.stringify(snapshot)
      window.localStorage.setItem(key, value)
      lastValue = value
    } catch {
      // The update still works for the current page.
    }
    listeners.forEach((listener) => listener())
  }

  return { getSnapshot, getServerSnapshot: () => initial, subscribe, update }
}

export function resetDemoData() {
  try {
    const storage = window.localStorage
    for (let index = storage.length - 1; index >= 0; index--) {
      const key = storage.key(index)
      if (key?.startsWith(prefix)) storage.removeItem(key)
    }
  } catch {
    // Reload also clears any in-memory demo state.
  }
  window.location.reload()
}
