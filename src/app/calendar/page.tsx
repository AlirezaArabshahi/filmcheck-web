'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { CalendarEntry } from '../../data/types'
import { calendarEntries, posterUrl } from '../../lib/catalog'
import { DEMO_TODAY, formatDate } from '../../lib/dates'
import shared from '../../styles/shared.module.css'
import styles from './CalendarPage.module.css'

const entries = calendarEntries()
const filters: { label: string; type?: CalendarEntry['type'] }[] = [
  { label: 'همه' },
  { label: 'سریال', type: 'series' },
  { label: 'فیلم', type: 'movies' },
]

export default function CalendarPage() {
  const [type, setType] = useState<CalendarEntry['type']>()
  const visible = type ? entries.filter((entry) => entry.type === type) : entries
  const days = Map.groupBy(visible, (entry) => entry.date)

  return (
    <main className={shared.page}>
      <h1 className={styles.heading}>تقویم فیلم و سریال</h1>
      <p className={styles.description}>تاریخ پخش فیلم‌ها و سریال‌ها</p>
      <div className={styles.filters} role="group" aria-label="نوع عنوان">
        {filters.map((filter) => (
          <button
            key={filter.label}
            type="button"
            className={shared.button}
            aria-pressed={type === filter.type}
            onClick={() => setType(filter.type)}
          >
            {filter.label}
          </button>
        ))}
      </div>
      {[...days].map(([date, releases]) => (
        <section key={date} className={styles.day} aria-labelledby={`day-${date}`}>
          <h2 id={`day-${date}`}>
            <time dateTime={date} aria-current={date === DEMO_TODAY ? 'date' : undefined}>
              {formatDate(date, { dateStyle: 'full' })}
            </time>
            {date === DEMO_TODAY && <span className={styles.today}>امروز</span>}
          </h2>
          <ul>
            {releases.map((entry) => (
              <li key={entry.id}>
                <Link href={entry.href} className={styles.entry}>
                  <img className={styles.poster} src={posterUrl(entry.posterPath)} alt={entry.title} loading="lazy" />
                  <div className={styles.entryDetails}>
                    <bdi>{entry.title}</bdi>
                    <bdi className={styles.subtitle}>{entry.subtitle}</bdi>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  )
}
