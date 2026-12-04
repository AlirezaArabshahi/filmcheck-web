'use client'

import { resetDemoData } from '../../context/storage'
import styles from './Navbar.module.css'

export default function DemoBanner() {
  return (
    <aside className={styles.banner}>
      <span>حالت دمو · کاتالوگ محلی و تقویم نمونه</span>
      <button type="button" onClick={resetDemoData}>ریست داده‌های دمو</button>
    </aside>
  )
}
