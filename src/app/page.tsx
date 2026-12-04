import Link from 'next/link'
import PosterCard from '../components/ui/PosterCard'
import { calendarEntries, posterUrl, released, upcoming } from '../lib/catalog'
import { DEMO_TODAY, daysUntil, formatDate } from '../lib/dates'
import shared from '../styles/shared.module.css'
import styles from './HomePage.module.css'

export default function HomePage() {
  const entries = calendarEntries()
  const rows = [
    { heading: 'فیلم‌ها و سریال‌های منتشرشده', titles: released() },
    { heading: 'به زودی', titles: upcoming() },
  ]

  return (
    <main className={shared.page}>
      <h1 className={styles.heading}>فیلم‌چک</h1>
      {rows.map(({ heading, titles }, index) => (
        <section key={heading} className={styles.section} aria-labelledby={`titles-${index}`}>
          <div className={styles.sectionHeader}>
            <h2 id={`titles-${index}`}>{heading}</h2>
            <Link href="/search">مشاهده همه</Link>
          </div>
          <ul className={styles.posters}>
            {titles.map((title) => (
              <li key={`${title.kind}-${title.id}`}><PosterCard title={title} /></li>
            ))}
          </ul>
        </section>
      ))}
      <section className={styles.section} aria-labelledby="week-heading">
        <h2 id="week-heading">این هفته</h2>
        <ol className={styles.week}>
          {Array.from({ length: 7 }, (_, offset) => {
            const day = new Date(DEMO_TODAY)
            day.setUTCDate(day.getUTCDate() + offset)
            const date = day.toISOString().slice(0, 10)
            const releases = entries.filter((entry) => entry.date === date).slice(0, 3)
            const remaining = daysUntil(date)
            const label = remaining === 0 ? 'امروز' : remaining === 1 ? 'فردا' :
              `${remaining.toLocaleString('fa-IR')} روز`

            return (
              <li key={date} className={styles.day} aria-current={offset === 0 ? 'date' : undefined}>
                <time dateTime={date}>{formatDate(date, { weekday: 'long', month: 'long', day: 'numeric' })}</time>
                <span className={styles.dayLabel}>{label}</span>
                {releases.length ? (
                  <ul className={styles.dayPosters}>
                    {releases.map((entry) => (
                      <li key={entry.id}>
                        <Link href={entry.href}>
                          <img src={posterUrl(entry.posterPath)} alt={entry.title} loading="lazy" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : <p className={styles.emptyDay}>بدون انتشار</p>}
              </li>
            )
          })}
        </ol>
      </section>
    </main>
  )
}
