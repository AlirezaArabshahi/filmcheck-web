import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import EpisodeList from '../../../components/ui/EpisodeList'
import LibraryToggle from '../../../components/ui/LibraryToggle'
import { episodesOf, findTitle, posterUrl, search } from '../../../lib/catalog'
import { formatDate } from '../../../lib/dates'
import shared from '../../../styles/shared.module.css'
import styles from './SeriesPage.module.css'

export const dynamicParams = false

export function generateStaticParams() {
  return search({ kind: 'series' }).map(({ id }) => ({ id: String(id) }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const title = findTitle('series', Number(id))
  if (!title) notFound()

  const name = `${title.title} | فیلم‌چک`
  const description = `اطلاعات سریال ${title.title} در فیلم‌چک · ${formatDate(title.releaseDate)}`
  return { title: name, description, openGraph: { title: name, description } }
}

export default async function SeriesPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const series = findTitle('series', Number(id))
  if (!series) notFound()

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
          <LibraryToggle kind="series" id={series.id} />
        </div>
      </div>
      <section className={styles.episodes} aria-labelledby="episodes-heading">
        <h2 id="episodes-heading">قسمت‌ها</h2>
        <EpisodeList episodes={episodesOf(series.id)} />
      </section>
    </main>
  )
}
