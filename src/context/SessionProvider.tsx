'use client'

import { createContext, useContext, useSyncExternalStore, type ReactNode } from 'react'
import { createStoredState } from './storage'

const session = createStoredState<boolean>('session', false, (value) => typeof value === 'boolean')

const SessionContext = createContext<{
  loggedIn: boolean
  setLoggedIn: (value: boolean) => void
} | null>(null)

function setLoggedIn(value: boolean) {
  session.update(() => value)
}

export default function SessionProvider({ children }: { children: ReactNode }) {
  const loggedIn = useSyncExternalStore(session.subscribe, session.getSnapshot, session.getServerSnapshot)

  return (
    <SessionContext.Provider value={{ loggedIn, setLoggedIn }}>
      {children}
    </SessionContext.Provider>
  )
}

export function useSession() {
  const session = useContext(SessionContext)
  if (!session) throw new Error('useSession requires SessionProvider')
  return session
}
