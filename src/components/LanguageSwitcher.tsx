import { Globe, ChevronDown } from 'lucide-react'

import useTranslation from '../hooks/useTranslation'

import type { Language } from '../types/settings'

export default function LanguageSwitcher() {
  const {
    language,
    changeLanguage,
    t,
  } = useTranslation()

  return (
    <div className="relative inline-flex items-center">

      <Globe
        size={18}
        className="pointer-events-none absolute left-3 text-[#4C956C]"
      />

      <select
        aria-label={t('language')}
        value={language}
        onChange={(event) =>
          changeLanguage(
            event.target.value as Language
          )
        }
        className="cursor-pointer appearance-none rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-9 text-sm font-medium text-[#123D2B] shadow-sm outline-none transition-all hover:border-[#4C956C] focus:ring-2 focus:ring-[#4C956C]/30"
      >
        <option value="en" lang="en">
          English
        </option>

        <option value="si" lang="si">
          සිංහල
        </option>

        <option value="ta" lang="ta">
          தமிழ்
        </option>

      </select>

      <ChevronDown
        size={15}
        className="pointer-events-none absolute right-3 text-gray-500"
      />

    </div>
  )
}