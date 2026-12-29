import { useState } from 'react'

import {
  Settings as SettingsIcon,
  Palette,
  Sun,
  Moon,
  Monitor,
  Globe,
  SlidersHorizontal,
  Database,
  ShieldCheck,
  Save,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Check,
  ExternalLink,
} from 'lucide-react'

import useSettings from '../hooks/useSettings'
import useTranslation from '../hooks/useTranslation'

import SettingsSection from '../components/SettingsSection'
import ToggleSwitch from '../components/ToggleSwitch'

import {
  DEFAULT_SETTINGS,
} from '../types/settings'

import type {
  Theme,
  Language,
  UserSettings,
} from '../types/settings'

import {
  settingsTranslations,
} from '../i18n/settingsTranslations'

const languages = [
  {
    id: 'en' as Language,
    name: 'English',
    nativeName: 'English',
  },
  {
    id: 'si' as Language,
    name: 'Sinhala',
    nativeName: 'සිංහල',
  },
  {
    id: 'ta' as Language,
    name: 'Tamil',
    nativeName: 'தமிழ்',
  },
]

type DisplaySettings = Omit<UserSettings, 'language'>

export default function Settings() {
  const {
    settings,
    updateSettings,
  } = useSettings()

  const { language } = useTranslation()

  const text = settingsTranslations[language]

  const [draft, setDraft] = useState<DisplaySettings>({
    theme: settings.theme,
    animations: settings.animations,
    rowsPerPage: settings.rowsPerPage,
  })

  const [message, setMessage] =
    useState<'saved' | 'saveError' | null>(null)

  const hasChanges =
    draft.theme !== settings.theme ||
    draft.animations !== settings.animations ||
    draft.rowsPerPage !== settings.rowsPerPage

  const themes = [
    {
      id: 'light' as Theme,
      name: text.light,
      description: text.lightDescription,
      icon: Sun,
    },
    {
      id: 'dark' as Theme,
      name: text.dark,
      description: text.darkDescription,
      icon: Moon,
    },
    {
      id: 'system' as Theme,
      name: text.system,
      description: text.systemDescription,
      icon: Monitor,
    },
  ]

  function updateDraft<K extends keyof DisplaySettings>(
    key: K,
    value: DisplaySettings[K]
  ) {
    setDraft((previous) => ({
      ...previous,
      [key]: value,
    }))

    setMessage(null)
  }

  function handleLanguage(nextLanguage: Language) {
    try {
      updateSettings({
        ...settings,
        language: nextLanguage,
      })

      setMessage('saved')
    } catch {
      setMessage('saveError')
    }
  }

  function handleSave() {
    try {
      updateSettings({
        ...settings,
        ...draft,
      })

      setMessage('saved')
    } catch {
      setMessage('saveError')
    }
  }

  function handleReset() {
    setDraft({
      theme: DEFAULT_SETTINGS.theme,
      animations: DEFAULT_SETTINGS.animations,
      rowsPerPage: DEFAULT_SETTINGS.rowsPerPage,
    })

    setMessage(null)
  }

  return (
    <main className="min-h-screen bg-[#F6F8F2]">

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">

        {/* Header */}

        <div className="mb-8">

          <p className="mb-3 text-xs font-semibold tracking-wider text-[#4C956C]">
            {text.tagline}
          </p>

          <h1 className="text-4xl font-bold text-[#123D2B] md:text-5xl">
            {text.heading}
          </h1>

          <p className="mt-3 leading-relaxed text-gray-500">
            {text.description}
          </p>

        </div>

        {/* Banner */}

        <section className="page-banner relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-[#123D2B] to-[#286447] p-6 text-white sm:p-8">

          <SettingsIcon
            size={210}
            strokeWidth={0.7}
            className="pointer-events-none absolute -bottom-12 right-0 text-white/10"
          />

          <div className="relative z-10">

            <p className="text-xs font-semibold tracking-widest text-[#D9ED92]">
              {text.banner}
            </p>

            <h2 className="mt-4 text-3xl font-bold">
              {text.bannerHeading}
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70">
              {text.bannerDescription}
            </p>

          </div>

        </section>

        <div className="space-y-6">

          {/* Language preferences */}

          <SettingsSection
            title={text.language}
            description={text.languageDescription}
            icon={Globe}
          >

            <div className="grid gap-4 sm:grid-cols-3">

              {languages.map((item) => {
                const selected = language === item.id

                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() =>
                      handleLanguage(item.id)
                    }
                    className={`min-w-0 rounded-2xl border-2 p-5 text-left transition-all ${
                      selected
                        ? 'border-[#4C956C] bg-[#E8F0E3]'
                        : 'border-gray-200 hover:border-[#4C956C]'
                    }`}
                  >

                    <div className="mb-5 flex items-center justify-between gap-3">

                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#123D2B] text-white">

                        <Globe size={24} />

                      </div>

                      {selected && (
                        <CheckCircle2
                          size={22}
                          className="text-[#4C956C]"
                        />
                      )}

                    </div>

                    <h3
                      lang={item.id}
                      className="text-xl font-bold text-[#123D2B]"
                    >
                      {item.nativeName}
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      {item.name}
                    </p>

                  </button>
                )
              })}

            </div>

          </SettingsSection>

          {/* Appearance */}

          <SettingsSection
            title={text.appearance}
            description={text.appearanceDescription}
            icon={Palette}
          >

            <div className="grid gap-4 sm:grid-cols-3">

              {themes.map((theme) => {
                const Icon = theme.icon

                const selected =
                  draft.theme === theme.id

                const dark =
                  theme.id === 'dark'

                return (
                  <button
                    key={theme.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() =>
                      updateDraft('theme', theme.id)
                    }
                    className={`min-w-0 rounded-2xl border-2 p-4 text-left transition-all ${
                      selected
                        ? 'border-[#4C956C] bg-[#E8F0E3]'
                        : 'border-gray-200 hover:border-[#4C956C]'
                    }`}
                  >

                    {/* Theme preview */}

                    <div
                      className={`mb-4 flex h-28 gap-2 rounded-xl p-3 ${
                        dark
                          ? 'bg-[#15251F]'
                          : 'bg-[#F6F8F2]'
                      }`}
                    >

                      <div className="w-1/4 rounded-md bg-[#123D2B]" />

                      <div className="flex flex-1 flex-col gap-2">

                        <div
                          className={`h-4 rounded-md ${
                            dark
                              ? 'bg-[#30443B]'
                              : 'bg-white'
                          }`}
                        />

                        <div className="flex flex-1 gap-2">

                          <div
                            className={`flex-1 rounded-md ${
                              dark
                                ? 'bg-[#243A30]'
                                : 'bg-white'
                            }`}
                          />

                          <div
                            className={`flex-1 rounded-md ${
                              dark
                                ? 'bg-[#243A30]'
                                : 'bg-white'
                            }`}
                          />

                        </div>

                      </div>

                    </div>

                    <div className="flex items-center justify-between gap-2">

                      <div className="flex items-center gap-2">

                        <Icon
                          size={18}
                          className="shrink-0 text-[#4C956C]"
                        />

                        <span className="font-semibold">
                          {theme.name}
                        </span>

                      </div>

                      {selected && (
                        <Check
                          size={18}
                          className="shrink-0 text-[#4C956C]"
                        />
                      )}

                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-gray-500">
                      {theme.description}
                    </p>

                  </button>
                )
              })}

            </div>

          </SettingsSection>

          {/* Display preferences */}

          <SettingsSection
            title={text.display}
            description={text.displayDescription}
            icon={SlidersHorizontal}
          >

            <div className="divide-y divide-gray-100">

              <div className="flex items-center justify-between gap-5 pb-6">

                <div className="min-w-0">

                  <h3 className="font-semibold">
                    {text.animations}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-gray-500">
                    {text.animationsDescription}
                  </p>

                </div>

                <div className="shrink-0">

                  <ToggleSwitch
                    label={text.animations}
                    checked={draft.animations}
                    onChange={(value) =>
                      updateDraft('animations', value)
                    }
                  />

                </div>

              </div>

              <div className="flex flex-wrap items-center justify-between gap-5 pt-6">

                <div className="min-w-0">

                  <h3 className="font-semibold">
                    {text.rows}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-gray-500">
                    {text.rowsDescription}
                  </p>

                </div>

                <select
                  aria-label={text.rows}
                  value={draft.rowsPerPage}
                  onChange={(event) =>
                    updateDraft(
                      'rowsPerPage',
                      Number(event.target.value)
                    )
                  }
                  className="max-w-full rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm outline-none focus:border-[#4C956C]"
                >

                  {[10, 25, 50, 100].map((size) => (
                    <option key={size} value={size}>
                      {size} {text.records}
                    </option>
                  ))}

                </select>

              </div>

            </div>

          </SettingsSection>

          {/* Data and storage */}

          <SettingsSection
            title={text.storage}
            description={text.storageDescription}
            icon={Database}
          >

            <div className="divide-y divide-gray-100">

              {[
                [text.storageMethod, text.browserStorage],
                [text.version, '1.0.0'],
                [text.provider, text.department],
                [text.format, 'JSON'],
                [text.datasets, '6'],
              ].map(([label, value]) => (

                <div
                  key={label}
                  className="flex flex-wrap items-center justify-between gap-3 py-4"
                >

                  <span className="text-sm text-gray-500">
                    {label}
                  </span>

                  <span className="text-sm font-semibold">
                    {value}
                  </span>

                </div>

              ))}

            </div>

            <a
              href="https://apiweb.doa.gov.lk"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#4C956C]"
            >

              {text.documentation}

              <ExternalLink
                size={15}
                className="shrink-0"
              />

            </a>

          </SettingsSection>

          {/* Privacy */}

          <SettingsSection
            title={text.privacy}
            description={text.privacyDescription}
            icon={ShieldCheck}
          >

            <div className="rounded-2xl bg-[#E8F0E3] p-5">

              <h3 className="font-semibold text-[#123D2B]">
                {text.localPreferences}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {text.localDescription}
              </p>

            </div>

          </SettingsSection>

        </div>

        {/* Save message */}

        {message && (
          <div
            role={message === 'saveError' ? 'alert' : 'status'}
            className={`mt-6 flex items-center gap-3 rounded-xl border p-4 text-sm ${
              message === 'saveError'
                ? 'border-red-200 bg-red-50 text-red-700'
                : 'border-green-200 bg-green-50 text-green-700'
            }`}
          >

            {message === 'saveError'
              ? <AlertCircle size={21} className="shrink-0" />
              : <CheckCircle2 size={21} className="shrink-0" />}

            {text[message]}

          </div>
        )}

        {/* Actions */}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

          <p className="text-sm text-gray-500">

            {hasChanges
              ? text.unsaved
              : text.upToDate}

          </p>

          <div className="flex flex-wrap gap-3">

            <button
              type="button"
              onClick={handleReset}
              className="flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-medium hover:bg-gray-50"
            >

              <RotateCcw
                size={17}
                className="shrink-0"
              />

              {text.reset}

            </button>

            <button
              type="button"
              onClick={handleSave}
              disabled={!hasChanges}
              className="flex items-center gap-2 rounded-xl bg-[#123D2B] px-5 py-3 text-sm font-medium text-white hover:bg-[#286447] disabled:cursor-not-allowed disabled:opacity-50"
            >

              <Save
                size={17}
                className="shrink-0"
              />

              {text.save}

            </button>

          </div>

        </div>

      </div>

    </main>
  )
}