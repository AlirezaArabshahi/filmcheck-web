// The sample episodes begin on this date.
export const DEMO_TODAY = '2024-09-26'

export function daysUntil(date: string, from = DEMO_TODAY) {
  return (Date.parse(date) - Date.parse(from)) / 86_400_000
}

export function formatDate(
  date: string,
  options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' },
) {
  if (date.length === 4) return Number(date).toLocaleString('fa-IR', { useGrouping: false })
  return new Date(date).toLocaleDateString('fa-IR', { ...options, timeZone: 'UTC' })
}
