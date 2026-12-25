import { useContext } from 'react'

import {
  SettingsContext,
} from '../context/settingsContextValue'

export default function useSettings() {
  const context = useContext(SettingsContext)

  if (!context) {
    throw new Error(
      'useSettings must be used within SettingsProvider'
    )
  }

  return context
}