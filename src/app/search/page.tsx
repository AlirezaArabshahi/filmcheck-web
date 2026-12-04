'use client'

import { useState } from 'react'
import PosterCard from '../../components/ui/PosterCard'
import type { Title } from '../../data/types'
import { genres, search } from '../../lib/catalog'
import shared from '../../styles/shared.module.css'
import styles from './SearchPage.module.css'

const pageSize = 24
const kinds: { label: string; value?: Title['kind'] }[] = [
  { label: 'همه' },
  { label: 'فیلم‌ها', value: 'movie' },
  { label: 'سریال‌ها', value: 'series' },
]
const catalogGenres = genres()

export default function SearchPage() {
  const [q, setQuery] = useState('')
  const [kind, setKind] = useState<Title['kind']>()
  const [genre, setGenre] = useState<string>()
  const [page, setPage] = useState(1)

  const matches = search({ q, kind, genre })
  const totalPages = Math.ceil(matches.length / pageSize)
  const results = matches.slice((page - 1) * pageSize, page * pageSize)

  return (
    <main className={shared.page}>
      <h1 className={styles.heading}>جستجو</h1>
      <input
        className={styles.query}
        type="search"
        aria-label="جستجو بر اساس عنوان"
        placeholder="جستجو بر اساس عنوان..."
        value={q}
        onChange={(event) => {
          setQuery(event.target.value)
          setPage(1)
        }}
      />
      <div className={styles.filters} role="group" aria-label="نوع عنوان">
        {kinds.map(({ label, value }) => (
          <button
            key={label}
            type="button"
            className={shared.button}
            aria-pressed={kind === value}
            onClick={() => {
              setKind(value)
              setPage(1)
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className={styles.filters} role="group" aria-label="ژانر">
        {catalogGenres.map((value) => (
          <button
            key={value}
            type="button"
            className={shared.button}
            aria-pressed={genre === value}
            onClick={() => {
              setGenre(genre === value ? undefined : value)
              setPage(1)
            }}
          >
            {value}
          </button>
        ))}
      </div>

      {results.length ? (
        <ul className={styles.results}>
          {results.map((title) => (
            <li key={`${title.kind}-${title.id}`}><PosterCard title={title} /></li>
          ))}
        </ul>
      ) : (
        <div className={styles.empty} role="status">
          <h2>نتیجه‌ای یافت نشد</h2>
          <p>فیلترها را تغییر دهید یا عبارت دیگری جستجو کنید.</p>
        </div>
      )}

      {totalPages > 1 && (
        <nav className={styles.pagination} aria-label="صفحه‌بندی نتایج">
          <button type="button" className={shared.button} disabled={page === 1} onClick={() => setPage(page - 1)}>
            قبلی
          </button>
          <span aria-live="polite">
            صفحه {page.toLocaleString('fa-IR')} از {totalPages.toLocaleString('fa-IR')}
          </span>
          <button type="button" className={shared.button} disabled={page === totalPages} onClick={() => setPage(page + 1)}>
            بعدی
          </button>
        </nav>
      )}
    </main>
  )
}
