import type {
  Season,
  SeasonType,
  SeasonStatus,
} from '../types/season'

export function getSeasonType(
  season: Season
): SeasonType {
  const code = season.code.toUpperCase()

  if (code.includes('MAHA')) return 'Maha'
  if (code.includes('YALA')) return 'Yala'

  return 'Other'
}

export function getSeasonStatus(
  season: Season
): SeasonStatus {
  const today = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Colombo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date())

  const start = season.startDate.slice(0, 10)
  const end = season.endDate.slice(0, 10)

  if (today < start) return 'Upcoming'
  if (today > end) return 'Completed'

  return 'Active'
}

export function formatSeasonDate(date: string): string {
  return new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export function getSeasonDuration(
  season: Season
): number {
  const start = new Date(season.startDate).getTime()
  const end = new Date(season.endDate).getTime()

  return Math.round(
    (end - start) / (1000 * 60 * 60 * 24)
  ) + 1
}