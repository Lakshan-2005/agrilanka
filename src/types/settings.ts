export type Theme = 'light' | 'dark' | 'system'

export interface UserSettings {
  theme: Theme
  animations: boolean
  rowsPerPage: number
}

export const DEFAULT_SETTINGS: UserSettings = {
  theme: 'light',
  animations: true,
  rowsPerPage: 10,
}