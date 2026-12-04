import { expect, test } from 'vitest'
import { daysUntil, DEMO_TODAY, formatDate } from './dates'

test('daysUntil counts UTC dates from demo today', () => {
  expect(daysUntil(DEMO_TODAY)).toBe(0)
  expect(daysUntil('2024-09-25')).toBe(-1)
  expect(daysUntil('2024-10-03')).toBe(7)
})

test('dates and year-only values use Persian formatting', () => {
  expect(formatDate(DEMO_TODAY, { month: 'long', day: 'numeric' })).toBe('۵ مهر')
  expect(formatDate('2026')).toBe('۲۰۲۶')
})
