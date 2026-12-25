import { useState } from 'react'

import {
  Settings as SettingsIcon,
  Palette,
  Sun,
  Moon,
  Monitor,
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

import SettingsSection from '../components/SettingsSection'
import ToggleSwitch from '../components/ToggleSwitch'

import {
  DEFAULT_SETTINGS,
} from '../types/settings'

import type {
  Theme,
  UserSettings,
} from '../types/settings'

const themes = [
  {
    id: 'light' as Theme,
    name: 'Light',
    description: 'Clean and bright workspace',
    icon: Sun,
  },
  {
    id: 'dark' as Theme,
    name: 'Dark',
    description: 'Comfortable low-light workspace',
    icon: Moon,
  },
  {
    id: 'system' as Theme,
    name: 'System',
    description: 'Follow your device preferences',
    icon: Monitor,
  },
]

export default function Settings() {
  const {
    settings,
    updateSettings,
  } = useSettings()

  const [draft, setDraft] =
    useState<UserSettings>({ ...settings })

  const [message, setMessage] = useState('')
  const [failed, setFailed] = useState(false)

  const hasChanges =
    JSON.stringify(draft) !== JSON.stringify(settings)

  function updateDraft<K extends keyof UserSettings>(
    key: K,
    value: UserSettings[K]
  ) {
    setDraft((previous) => ({
      ...previous,
      [key]: value,
    }))

    setMessage('')
    setFailed(false)
  }

  function handleSave() {
    try {
      updateSettings(draft)
      setFailed(false)
      setMessage('Your preferences have been saved successfully.')
    } catch {
      setFailed(true)
      setMessage('Unable to save preferences. Please check browser storage permissions.')
    }
  }

  function handleReset() {
    setDraft({ ...DEFAULT_SETTINGS })
    setMessage('')
    setFailed(false)
  }

  return (
    <main className="min-h-screen bg-[#F6F8F2]">

      <div className="mx-auto max-w-6xl px-6 py-10">

        {/* Header */}

        <div className="mb-8">

          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#4C956C]">
            WORKSPACE PREFERENCES
          </p>

          <h1 className="text-4xl font-bold text-[#123D2B] md:text-5xl">
            Settings
          </h1>

          <p className="mt-3 text-gray-500">
            Customize your AgriLanka experience.
          </p>

        </div>

        {/* Banner */}

        <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-[#123D2B] to-[#286447] p-8 text-white">

          <SettingsIcon
            size={210}
            strokeWidth={0.7}
            className="pointer-events-none absolute -bottom-12 right-0 text-white/10"
          />

          <div className="relative z-10">

            <p className="text-xs font-semibold tracking-widest text-[#D9ED92]">
              PERSONALIZED WORKSPACE
            </p>

            <h2 className="mt-4 text-3xl font-bold">
              Make AgriLanka yours
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70">
              Manage your appearance, accessibility
              and data display preferences.
              Your settings are stored locally
              in your browser.
            </p>

          </div>

        </section>

        <div className="space-y-6">

          {/* Appearance */}

          <SettingsSection
            title="Appearance"
            description="Customize your workspace appearance"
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
                    className={`rounded-2xl border-2 p-4 text-left transition-all ${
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

                    <div className="flex items-center justify-between">

                      <div className="flex items-center gap-2">

                        <Icon
                          size={18}
                          className="text-[#4C956C]"
                        />

                        <span className="font-semibold">
                          {theme.name}
                        </span>

                      </div>

                      {selected && (
                        <Check
                          size={18}
                          className="text-[#4C956C]"
                        />
                      )}

                    </div>

                    <p className="mt-2 text-xs text-gray-500">
                      {theme.description}
                    </p>

                  </button>
                )
              })}

            </div>

          </SettingsSection>

          {/* Display preferences */}

          <SettingsSection
            title="Display Preferences"
            description="Personalize your data workspace"
            icon={SlidersHorizontal}
          >

            <div className="divide-y divide-gray-100">

              <div className="flex items-center justify-between gap-5 pb-6">

                <div>

                  <h3 className="font-semibold">
                    Interface Animations
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Enable smooth interface transitions
                    and motion effects.
                  </p>

                </div>

                <ToggleSwitch
                  label="Interface animations"
                  checked={draft.animations}
                  onChange={(value) =>
                    updateDraft('animations', value)
                  }
                />

              </div>

              <div className="flex flex-wrap items-center justify-between gap-5 pt-6">

                <div>

                  <h3 className="font-semibold">
                    Default Rows Per Page
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Choose the default number of records
                    displayed in Data Explorer.
                  </p>

                </div>

                <select
                  aria-label="Default rows per page"
                  value={draft.rowsPerPage}
                  onChange={(event) =>
                    updateDraft(
                      'rowsPerPage',
                      Number(event.target.value)
                    )
                  }
                  className="rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm outline-none focus:border-[#4C956C]"
                >

                  {[10, 25, 50, 100].map((size) => (
                    <option key={size} value={size}>
                      {size} records
                    </option>
                  ))}

                </select>

              </div>

            </div>

          </SettingsSection>

          {/* Data and storage */}

          <SettingsSection
            title="Data & Storage"
            description="Manage locally stored preferences"
            icon={Database}
          >

            <div className="divide-y divide-gray-100">

              {[
                ['Storage Method', 'Browser Local Storage'],
                ['Application Version', '1.0.0'],
                ['Data Provider', 'Department of Agriculture'],
                ['API Format', 'JSON'],
                ['Available Datasets', '6'],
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

              Official API Documentation

              <ExternalLink size={15} />

            </a>

          </SettingsSection>

          {/* Privacy */}

          <SettingsSection
            title="Privacy & Security"
            description="Information about your preferences"
            icon={ShieldCheck}
          >

            <div className="rounded-2xl bg-[#E8F0E3] p-5">

              <h3 className="font-semibold text-[#123D2B]">
                Local preferences
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                Your appearance and display preferences
                are saved in this browser. These preferences
                are not submitted to the agricultural API.
                Clearing browser storage will remove them.
              </p>

            </div>

          </SettingsSection>

        </div>

        {/* Save message */}

        {message && (
          <div
            role="status"
            className={`mt-6 flex items-center gap-3 rounded-xl border p-4 text-sm ${
              failed
                ? 'border-red-200 bg-red-50 text-red-700'
                : 'border-green-200 bg-green-50 text-green-700'
            }`}
          >

            {failed
              ? <AlertCircle size={21} />
              : <CheckCircle2 size={21} />}

            {message}

          </div>
        )}

        {/* Actions */}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

          <p className="text-sm text-gray-500">

            {hasChanges
              ? 'You have unsaved changes.'
              : 'Your preferences are up to date.'}

          </p>

          <div className="flex flex-wrap gap-3">

            <button
              onClick={handleReset}
              className="flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-medium hover:bg-gray-50"
            >

              <RotateCcw size={17} />

              Reset Defaults

            </button>

            <button
              onClick={handleSave}
              disabled={!hasChanges}
              className="flex items-center gap-2 rounded-xl bg-[#123D2B] px-5 py-3 text-sm font-medium text-white hover:bg-[#286447] disabled:cursor-not-allowed disabled:opacity-50"
            >

              <Save size={17} />

              Save Preferences

            </button>

          </div>

        </div>

      </div>

    </main>
  )
}