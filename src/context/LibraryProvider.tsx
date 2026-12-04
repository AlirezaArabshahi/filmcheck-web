'use client'

import { createContext, useContext, useSyncExternalStore, type ReactNode } from 'react'
import { createStoredState } from './storage'

type Library = {
  follows: number[]
  watchedEpisodes: number[]
  watchedMovies: number[]
}

const emptyLibrary: Library = { follows: [], watchedEpisodes: [], watchedMovies: [] }

function isIdList(value: unknown): value is number[] {
  return Array.isArray(value) && value.every((id) => typeof id === 'number' && Number.isSafeInteger(id))
}

function isLibrary(value: unknown): value is Library {
  return typeof value === 'object' && value !== null &&
    'follows' in value && isIdList(value.follows) &&
    'watchedEpisodes' in value && isIdList(value.watchedEpisodes) &&
    'watchedMovies' in value && isIdList(value.watchedMovies)
}

const library = createStoredState('library', emptyLibrary, isLibrary)
const LibraryContext = createContext<{
  state: Library
  markEpisodesWatched: (ids: number[]) => void
  toggle: (list: keyof Library, id: number) => void
} | null>(null)

function toggle(list: keyof Library, id: number) {
  library.update((state) => ({
    ...state,
    [list]: state[list].includes(id)
      ? state[list].filter((savedId) => savedId !== id)
      : [...state[list], id],
  }))
}

function markEpisodesWatched(ids: number[]) {
  library.update((state) => ({
    ...state,
    watchedEpisodes: [...new Set([...state.watchedEpisodes, ...ids])],
  }))
}

export default function LibraryProvider({ children }: { children: ReactNode }) {
  const state = useSyncExternalStore(library.subscribe, library.getSnapshot, library.getServerSnapshot)

  return (
    <LibraryContext.Provider value={{ state, toggle, markEpisodesWatched }}>
      {children}
    </LibraryContext.Provider>
  )
}

export function useLibrary() {
  const library = useContext(LibraryContext)
  if (!library) throw new Error('useLibrary requires LibraryProvider')
  return library
}
