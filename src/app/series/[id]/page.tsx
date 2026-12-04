import { notFound } from 'next/navigation'
import { episodesOf, findTitle, posterUrl, search } from '../../../lib/catalog'
import { formatDate } from '../../../lib/dates'
import shared from '../../../styles/shared.module.css'
import styles from './SeriesPage.module.css'

export const dynamicParams = false

export function generateStaticParams() {
  return search({ kind: 'series' }).map(({ id }) => ({ id: String(id) }))
}

export default async function SeriesPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const series = findTitle('series', Number(id))
  if (!series) notFound()

  const seasons = Map.groupBy(episodesOf(series.id), (episode) => episode.seasonNumber)

  return (
    <main className={shared.page}>
      <div className={shared.detail}>
        {series.posterPath && (
          <img className={shared.detailPoster} src={posterUrl(series.posterPath)} alt={series.title} loading="lazy" />
        )}
        <div className={shared.detailInfo}>
          <h1><bdi>{series.title}</bdi></h1>
          {series.network && <p>شبکه <bdi>{series.network}</bdi></p>}
          <p>اولین پخش <time dateTime={series.releaseDate}>{formatDate(series.releaseDate)}</time></p>
          {series.genres.length > 0 && (
            <ul className={shared.genres}>
              {series.genres.map((genre) => <li key={genre}>{genre}</li>)}
            </ul>
          )}
        </div>
      </div>
      <section className={styles.episodes} aria-labelledby="episodes-heading">
        <h2 id="episodes-heading">قسمت‌ها</h2>
        {seasons.size === 0 && <p>قسمتی یافت نشد</p>}
        {[...seasons.keys()].sort((a, b) => a - b).map((season) => (
          <details key={season} open>
            <summary>فصل {season.toLocaleString('fa-IR')}</summary>
            <ol>
              {seasons.get(season)?.toSorted((a, b) => a.episodeNumber - b.episodeNumber).map((episode) => (
                <li key={episode.id} value={episode.episodeNumber}>
                  <bdi>{episode.title}</bdi>
                  <time dateTime={episode.airDate}>{formatDate(episode.airDate)}</time>
                </li>
              ))}
            </ol>
          </details>
        ))}
      </section>
    </main>
  )
}
