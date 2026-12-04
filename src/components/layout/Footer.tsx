import Link from 'next/link'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <div>
          <Link className={styles.brand} href="/">فیلم‌چک</Link>
          <p>مرجع ثبت، اطلاع‌رسانی و مدیریت فیلم و سریال</p>
        </div>
        <nav className={styles.links} aria-label="پیوندهای فوتر">
          <Link href="/about">درباره ما</Link>
          <Link href="/about#contact">تماس با ما</Link>
          <Link href="/about#credits">حقوق و منابع</Link>
        </nav>
        <small>© {new Date().getUTCFullYear().toLocaleString('fa-IR', { useGrouping: false })}</small>
      </div>
    </footer>
  )
}
