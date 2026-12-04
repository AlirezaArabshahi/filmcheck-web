import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import PosterCard from './components/ui/PosterCard'
import type { Title } from './data/types'

const movie: Title = {
  kind: 'movie',
  id: 12,
  title: 'Sample title',
  posterPath: '/demo/posters/12.webp',
  releaseDate: '2026',
  genres: [],
}

test('PosterCard renders a linked poster with its type, title and year', () => {
  const markup = renderToStaticMarkup(<PosterCard title={movie} />)
  expect(markup).toContain('href="/movies/12"')
  expect(markup).toContain('alt="Sample title"')
  expect(markup).toContain('loading="lazy"')
  expect(markup).toContain('فیلم')
  expect(markup).toContain('۲۰۲۶')
})

test('PosterCard renders a placeholder when no poster path is available', () => {
  const markup = renderToStaticMarkup(<PosterCard title={{ ...movie, posterPath: '' }} />)
  expect(markup).not.toContain('<img')
  expect(markup).toContain('Sample title')
})
