import { notFound } from 'next/navigation'
import LibraryToggle from '../../../components/ui/LibraryToggle'
import { findTitle, posterUrl, search } from '../../../lib/catalog'
import { formatDate } from '../../../lib/dates'
import shared from '../../../styles/shared.module.css'
import styles from './MoviePage.module.css'

export const dynamicParams = false

export function generateStaticParams() {
  return search({ kind: 'movie' }).map(({ id }) => ({ id: String(id) }))
}

export default async function MoviePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const movie = findTitle('movie', Number(id))
  if (!movie) notFound()

  return (
    <main className={shared.page}>
      <div className={shared.detail}>
        {movie.posterPath && (
          <img className={shared.detailPoster} src={posterUrl(movie.posterPath)} alt={movie.title} loading="lazy" />
        )}
        <div className={shared.detailInfo}>
          <h1><bdi>{movie.title}</bdi></h1>
          <time className={styles.date} dateTime={movie.releaseDate}>{formatDate(movie.releaseDate)}</time>
          {movie.genres.length > 0 && (
            <ul className={shared.genres}>
              {movie.genres.map((genre) => <li key={genre}>{genre}</li>)}
            </ul>
          )}
          <LibraryToggle kind="movie" id={movie.id} />
        </div>
      </div>
    </main>
  )
}
