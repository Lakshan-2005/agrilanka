import useSettings from './useSettings'

import {
  translations,
} from '../i18n/translations'

import type {
  TranslationKey,
} from '../i18n/translations'

import type {
  Language,
} from '../types/settings'

export default function useTranslation() {
  const { settings, updateSettings } = useSettings()

  const language: Language =
    settings.language === 'si' ||
    settings.language === 'ta'
      ? settings.language
      : 'en'

  function t(key: TranslationKey): string {
    return translations[language][key]
      || translations.en[key]
  }

  function changeLanguage(nextLanguage: Language) {
    updateSettings({
      ...settings,
      language: nextLanguage,
    })
  }

  return {
    t,
    language,
    changeLanguage,
  }
}