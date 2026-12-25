export interface Season {
  id: number
  code: string
  year: number
  month: number
  seasonName: string
  startDate: string
  endDate: string
}

export type SeasonType = 'Maha' | 'Yala' | 'Other'

export type SeasonStatus =
  | 'Active'
  | 'Upcoming'
  | 'Completed'