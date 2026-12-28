export type Theme = 'light' | 'dark' | 'system'

export type Language = 'en' | 'si' | 'ta'

export interface UserSettings {
  theme: Theme
  animations: boolean
  rowsPerPage: number
  language: Language
}

export const DEFAULT_SETTINGS: UserSettings = {
  theme: 'light',
  animations: true,
  rowsPerPage: 10,
  language: 'en',
}