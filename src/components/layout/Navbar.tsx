'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession } from '../../context/SessionProvider'
import styles from './Navbar.module.css'

const links = [
  { href: '/', label: 'خانه' },
  { href: '/calendar', label: 'تقویم' },
  { href: '/search', label: 'جستجو' },
  { href: '/profile', label: 'پروفایل' },
  { href: '/about', label: 'درباره ما' },
]

export default function Navbar() {
  const { loggedIn, setLoggedIn } = useSession()
  const pathname = usePathname().replace(/\/$/, '') || '/'

  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="ناوبری اصلی">
        <Link className={styles.brand} href="/">فیلم‌چک</Link>
        <div className={styles.links}>
          {links.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}>
              {label}
            </Link>
          ))}
        </div>
        {loggedIn ? (
          <button type="button" className={styles.account} onClick={() => setLoggedIn(false)}>خروج</button>
        ) : (
          <Link className={styles.account} href="/login">ورود</Link>
        )}
      </nav>
    </header>
  )
}
