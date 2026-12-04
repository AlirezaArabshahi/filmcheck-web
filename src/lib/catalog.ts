import catalog from '../data/catalog.json'
import type { CalendarEntry, Episode, Title } from '../data/types'
import { DEMO_TODAY, daysUntil } from './dates'

const titles: Title[] = [
  ...catalog.movies.map((movie): Title => ({
    kind: 'movie',
    id: movie.id,
    title: movie.title,
    posterPath: movie.posterPath,
    releaseDate: movie.releaseDate,
    genres: movie.genreNames ? [movie.genreNames] : [],
  })),
  ...catalog.series.map((series): Title => ({
    kind: 'series',
    id: series.id,
    title: series.title,
    posterPath: series.posterPath,
    releaseDate: series.firstAirDate,
    genres: series.genres,
    network: series.network,
  })),
]

const episodes: Record<string, Episode[]> = catalog.episodesBySeriesId

function compareRelease(a: Title, b: Title) {
  return a.releaseDate.localeCompare(b.releaseDate)
}

export function released() {
  return titles.filter(({ releaseDate }) => releaseDate <= DEMO_TODAY)
    .sort((a, b) => compareRelease(b, a))
}

export function upcoming() {
  return titles.filter(({ releaseDate }) => releaseDate > DEMO_TODAY).sort(compareRelease)
}

export function search({ q = '', kind, genre }: {
  q?: string
  kind?: Title['kind']
  genre?: string
} = {}) {
  const query = q.trim().toLowerCase()
  return titles.filter((title) =>
    title.title.toLowerCase().includes(query) &&
    (!kind || title.kind === kind) &&
    (!genre || title.genres.includes(genre)),
  )
}

export function findTitle(kind: Title['kind'], id: number) {
  return titles.find((title) => title.kind === kind && title.id === id)
}

export function episodesOf(seriesId: number) {
  return episodes[seriesId] ?? []
}

export function episodesAroundToday(followedIds: readonly number[]) {
  return followedIds.flatMap(episodesOf)
    .filter(({ airDate }) => Math.abs(daysUntil(airDate)) <= 7)
    .sort((a, b) => a.airDate.localeCompare(b.airDate))
}

export function nextUnwatchedEpisode(episodes: readonly Episode[], watchedIds: readonly number[]) {
  return episodes.toSorted((a, b) => a.seasonNumber - b.seasonNumber || a.episodeNumber - b.episodeNumber)
    .find(({ id }) => !watchedIds.includes(id))
}

export function calendarEntries(): CalendarEntry[] {
  return catalog.calendar
    .filter((entry): entry is typeof entry & CalendarEntry =>
      entry.type === 'movies' || entry.type === 'series',
    )
    .sort((a, b) => a.date.localeCompare(b.date))
}

export function genres() {
  return [...catalog.genres]
}

export function posterUrl(path: string) {
  return (process.env.NEXT_PUBLIC_BASE_PATH ?? '') + path
}
