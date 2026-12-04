import { expect, test } from 'vitest'
import { calendarEntries, episodesOf, released, search, upcoming } from './catalog'
import { DEMO_TODAY } from './dates'

test('released and upcoming partition the catalog in date order', () => {
  const past = released()
  const future = upcoming()
  expect([...past, ...future]).toHaveLength(search().length)
  expect(past.every((title) => !future.includes(title))).toBe(true)
  const pastDates = past.map(({ releaseDate }) => releaseDate)
  const futureDates = future.map(({ releaseDate }) => releaseDate)
  expect(pastDates).toEqual([...pastDates].sort().reverse())
  expect(futureDates).toEqual([...futureDates].sort())
  expect(pastDates.every((date) => date <= DEMO_TODAY)).toBe(true)
  expect(futureDates.every((date) => date > DEMO_TODAY)).toBe(true)
})

test('search combines query, kind and genre', () => {
  const matches = search({ q: '  flor ', kind: 'movie', genre: 'مستند' })
  expect(matches.map(({ title }) => title)).toEqual(['Flor da Paisagem'])
  expect(search({ q: 'flor', kind: 'series' })).toEqual([])
  expect(search({ q: 'flor', genre: 'کمدی' })).toEqual([])
})

test('episodes belong to the requested series', () => {
  const episodes = episodesOf(168096874)
  expect(episodes[0].title).toBe('Rapture')
  expect(episodes.every(({ seriesId }) => seriesId === 168096874)).toBe(true)
  expect(episodesOf(168096875)).toEqual([])
})

test('calendar is sorted in ascending date order', () => {
  const dates = calendarEntries().map(({ date }) => date)
  expect(dates).toEqual([...dates].sort())
})
