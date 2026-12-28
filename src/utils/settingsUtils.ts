import { DEFAULT_SETTINGS } from '../types/settings'
import type { UserSettings } from '../types/settings'

const STORAGE_KEY = 'agrilanka-preferences'

export function loadSettings(): UserSettings {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)

    if (!stored) {
      return { ...DEFAULT_SETTINGS }
    }

    const parsed = JSON.parse(stored)

    return {
      theme: ['light', 'dark', 'system'].includes(parsed.theme)
        ? parsed.theme
        : DEFAULT_SETTINGS.theme,

      animations:
        typeof parsed.animations === 'boolean'
          ? parsed.animations
          : DEFAULT_SETTINGS.animations,

      rowsPerPage: [10, 25, 50, 100].includes(parsed.rowsPerPage)
        ? parsed.rowsPerPage
        : DEFAULT_SETTINGS.rowsPerPage,

      language:
        parsed.language === 'en' ||
        parsed.language === 'si' ||
        parsed.language === 'ta'
          ? parsed.language
          : DEFAULT_SETTINGS.language,
    }
  } catch {
    return { ...DEFAULT_SETTINGS }
  }
}

export function saveSettings(settings: UserSettings) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(settings)
  )
}

export function applyTheme(theme: UserSettings['theme']) {
  const dark =
    theme === 'dark' ||
    (
      theme === 'system' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
    )

  document.documentElement.classList.toggle('dark', dark)

  document.documentElement.style.colorScheme =
    dark ? 'dark' : 'light'
}

export function applyLanguage(
  language: UserSettings['language']
) {
  document.documentElement.lang = language
}