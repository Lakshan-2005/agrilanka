import {
  useEffect,
  useState,
} from 'react'

import type { ReactNode } from 'react'

import { MotionConfig } from 'motion/react'

import { SettingsContext } from './settingsContextValue'

import { DEFAULT_SETTINGS } from '../types/settings'

import type { UserSettings } from '../types/settings'

import {
  loadSettings,
  saveSettings,
  applyTheme,
} from '../utils/settingsUtils'

export function SettingsProvider({
  children,
}: {
  children: ReactNode
}) {
  const [settings, setSettings] =
    useState<UserSettings>(loadSettings)

  useEffect(() => {
    applyTheme(settings.theme)

    const media = window.matchMedia(
      '(prefers-color-scheme: dark)'
    )

    function handleChange() {
      applyTheme(settings.theme)
    }

    media.addEventListener('change', handleChange)

    return () => {
      media.removeEventListener('change', handleChange)
    }
  }, [settings.theme])

  useEffect(() => {
    document.documentElement.classList.toggle(
      'reduce-animations',
      !settings.animations
    )
  }, [settings.animations])

  function updateSettings(nextSettings: UserSettings) {
    saveSettings(nextSettings)
    setSettings(nextSettings)
  }

  function resetSettings() {
    updateSettings({ ...DEFAULT_SETTINGS })
  }

  return (
    <SettingsContext.Provider
      value={{
        settings,
        updateSettings,
        resetSettings,
      }}
    >
      <MotionConfig
        reducedMotion={
          settings.animations ? 'user' : 'always'
        }
        transition={
          settings.animations
            ? undefined
            : { duration: 0 }
        }
      >
        {children}
      </MotionConfig>
    </SettingsContext.Provider>
  )
}