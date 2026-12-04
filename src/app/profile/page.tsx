'use client'

import Link from 'next/link'
import PosterCard from '../../components/ui/PosterCard'
import { useLibrary } from '../../context/LibraryProvider'
import { useSession } from '../../context/SessionProvider'
import { episodesOf, findTitle } from '../../lib/catalog'
import shared from '../../styles/shared.module.css'
import styles from './ProfilePage.module.css'

export default function ProfilePage() {
  const { loggedIn } = useSession()
  const { state } = useLibrary()

  const series = state.follows.map((id) => findTitle('series', id)).filter((title) => title !== undefined)
  const movies = state.watchedMovies.map((id) => findTitle('movie', id)).filter((title) => title !== undefined)

  return (
    <main className={shared.page}>
      <h1>پروفایل</h1>
      {!loggedIn ? (
        <p><Link href={{ pathname: '/login', query: { returnTo: '/profile' } }}>برای دیدن پروفایل وارد شوید</Link></p>
      ) : series.length === 0 && movies.length === 0 ? (
        <>
          <h2>کتابخانه شما خالی است</h2>
          <p>با جستجو و دنبال کردن سریال‌ها، آنها را به کتابخانه خود اضافه کنید.</p>
        </>
      ) : (
        <>
          <section aria-labelledby="followed-heading">
            <h2 id="followed-heading">سریال‌های دنبال‌شده</h2>
            <ul className={styles.grid}>
              {series.map((title) => {
                const episodes = episodesOf(title.id)
                const watched = episodes.filter(({ id }) => state.watchedEpisodes.includes(id)).length
                const progress = `${watched.toLocaleString('fa-IR')} از ${episodes.length.toLocaleString('fa-IR')} قسمت دیده شده`

                return (
                  <li key={title.id}>
                    <PosterCard title={title} />
                    {episodes.length > 0 && (
                      <div className={styles.progress}>
                        <span id={`progress-${title.id}`}>{progress}</span>
                        <progress aria-labelledby={`progress-${title.id}`} max={episodes.length} value={watched} />
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </section>
          <section aria-labelledby="watched-heading">
            <h2 id="watched-heading">فیلم‌های دیده‌شده</h2>
            <ul className={styles.grid}>
              {movies.map((title) => <li key={title.id}><PosterCard title={title} /></li>)}
            </ul>
          </section>
        </>
      )}
    </main>
  )
}
