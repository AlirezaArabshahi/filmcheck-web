import Link from 'next/link'
import styles from '../styles/shared.module.css'

export default function NotFound() {
  return (
    <main className={styles.page}>
      <h1>صفحه پیدا نشد</h1>
      <Link href="/" className={styles.button}>بازگشت به خانه</Link>
    </main>
  )
}
