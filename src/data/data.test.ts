import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, test } from 'vitest'
import catalog from './catalog.json'

test('title IDs are unique per kind', () => {
  for (const titles of [catalog.movies, catalog.series]) {
    expect(new Set(titles.map(({ id }) => id)).size).toBe(titles.length)
  }
})

test('poster files exist', () => {
  for (const { posterPath } of [...catalog.movies, ...catalog.series, ...catalog.calendar]) {
    expect(existsSync(resolve('public', '.' + posterPath)), posterPath).toBe(true)
  }
})

test('calendar links point to existing titles', () => {
  const routes = new Set([
    ...catalog.movies.map(({ id }) => '/movies/' + id),
    ...catalog.series.map(({ id }) => '/series/' + id),
  ])
  for (const { href } of catalog.calendar) expect(routes.has(href), href).toBe(true)
})
