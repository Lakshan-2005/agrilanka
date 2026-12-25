import { createContext } from 'react'

import type { UserSettings } from '../types/settings'

interface SettingsContextValue {
  settings: UserSettings
  updateSettings: (settings: UserSettings) => void
  resetSettings: () => void
}

export const SettingsContext =
  createContext<SettingsContextValue | undefined>(
    undefined
  )