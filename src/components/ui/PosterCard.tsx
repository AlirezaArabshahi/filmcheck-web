import Link from 'next/link'
import type { Title } from '../../data/types'
import { posterUrl } from '../../lib/catalog'
import { formatDate } from '../../lib/dates'
import styles from './PosterCard.module.css'

export default function PosterCard({ title }: { title: Title }) {
  const { kind, id, posterPath, releaseDate } = title
  const route = kind === 'movie' ? 'movies' : 'series'

  return (
    <Link href={`/${route}/${id}`} className={styles.card}>
      <div className={styles.poster}>
        {posterPath && <img src={posterUrl(posterPath)} alt={title.title} loading="lazy" />}
        <span className={styles.badge}>{kind === 'movie' ? 'فیلم' : 'سریال'}</span>
      </div>
      <bdi className={styles.title} title={title.title}>{title.title}</bdi>
      <time dateTime={releaseDate} className={styles.date}>{formatDate(releaseDate)}</time>
    </Link>
  )
}
