'use client'

import { useRouter } from 'next/navigation'
import { useSession } from '../../context/SessionProvider'
import styles from '../../styles/shared.module.css'

export default function LoginPage() {
  const router = useRouter()
  const { setLoggedIn } = useSession()

  function login() {
    setLoggedIn(true)
    const returnTo = new URLSearchParams(window.location.search).get('returnTo')
    if (returnTo?.startsWith('/') && !returnTo.startsWith('//')) {
      const destination = URL.parse(returnTo, window.location.origin)
      if (destination?.origin === window.location.origin && !destination.pathname.startsWith('//')) {
        router.replace(destination.pathname + destination.search + destination.hash)
        return
      }
    }
    router.replace('/')
  }

  return (
    <main className={styles.page}>
      <h1>ورود</h1>
      <p>برای ادامه با حساب دمو وارد شوید.</p>
      <button type="button" className={styles.button} onClick={login}>ورود با حساب دمو</button>
    </main>
  )
}
