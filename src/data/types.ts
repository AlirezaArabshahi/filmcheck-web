export type Title = {
  kind: 'movie' | 'series'
  id: number
  title: string
  posterPath: string
  releaseDate: string
  genres: string[]
  network?: string
}

export type Episode = {
  id: number
  seriesId: number
  seasonNumber: number
  episodeNumber: number
  title: string
  airDate: string
  network: string
}

export type CalendarEntry = {
  id: string
  type: 'movies' | 'series'
  title: string
  date: string
  subtitle: string
  countries?: string
  posterPath: string
  href: string
}
