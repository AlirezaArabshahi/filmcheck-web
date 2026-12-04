'use client'

import Link from 'next/link'
import { useLibrary } from '../../context/LibraryProvider'
import { useSession } from '../../context/SessionProvider'
import type { Title } from '../../data/types'
import styles from '../../styles/shared.module.css'

export default function LibraryToggle({ kind, id }: Pick<Title, 'kind' | 'id'>) {
  const { loggedIn } = useSession()
  const { state, toggle } = useLibrary()
  const isSeries = kind === 'series'
  const list = isSeries ? 'follows' : 'watchedMovies'
  const selected = loggedIn && state[list].includes(id)
  const label = isSeries
    ? (selected ? 'دنبال شده' : 'دنبال کن')
    : (selected ? 'دیده شده' : 'علامت‌گذاری به عنوان دیده‌شده')
  const returnTo = `/${isSeries ? 'series' : 'movies'}/${id}`

  return (
    <div>
      <button
        type="button"
        className={styles.button}
        disabled={!loggedIn}
        aria-pressed={selected}
        onClick={() => toggle(list, id)}
      >
        {label}
      </button>
      {!loggedIn && (
        <p>
          <Link href={{ pathname: '/login', query: { returnTo } }}>
            {isSeries ? 'برای دنبال کردن وارد شوید' : 'برای ثبت دیده‌شده وارد شوید'}
          </Link>
        </p>
      )}
    </div>
  )
}
