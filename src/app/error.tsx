'use client'

import styles from '../styles/shared.module.css'

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className={styles.page}>
      <h1>مشکلی پیش آمد</h1>
      <button type="button" className={styles.button} onClick={reset}>دوباره تلاش کنید</button>
    </main>
  )
}
