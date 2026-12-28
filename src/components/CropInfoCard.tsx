import {
  Database,
  Info,
  ExternalLink,
} from 'lucide-react'

import type { LucideIcon } from 'lucide-react'

import useTranslation from '../hooks/useTranslation'

import {
  cropDetailsTranslations,
} from '../i18n/cropDetailsTranslations'

interface CropInfoCardProps {
  title: string
  value?: string | number | null
  icon: LucideIcon
  source?: 'official' | 'supplementary' | 'unavailable'
  sourceName?: string
  sourceUrl?: string
}

export default function CropInfoCard({
  title,
  value,
  icon: Icon,
  source,
  sourceUrl,
}: CropInfoCardProps) {
  const { language } = useTranslation()

  const text = cropDetailsTranslations[language]

  const hasValue =
    value !== undefined &&
    value !== null &&
    String(value).trim() !== '' &&
    source !== 'unavailable' &&
    source !== 'supplementary'

  return (
    <article className="group flex h-full min-w-0 flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      <div
        className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${
          hasValue
            ? 'bg-[#E8F0E3] text-[#4C956C]'
            : 'bg-gray-100 text-gray-400'
        }`}
      >

        <Icon size={24} />

      </div>

      <h3 className="text-sm font-medium leading-relaxed text-gray-500">

        {title}

      </h3>

      {hasValue ? (

        <p className="mt-3 break-words text-xl font-semibold leading-relaxed text-[#123D2B]">

          {value}

        </p>

      ) : (

        <div className="mt-3">

          <p className="text-lg font-semibold leading-relaxed text-gray-500">

            {text.dataUnavailable}

          </p>

          <p className="mt-2 text-sm leading-relaxed text-gray-400">

            {text.missingDescription}

          </p>

        </div>

      )}

      <div className="mt-auto pt-5">

        <div className="border-t border-gray-100 pt-4">

          {hasValue ? (

            <div className="flex flex-wrap items-center justify-between gap-2">

              <span className="flex items-center gap-2 text-xs font-medium text-[#4C956C]">

                <Database
                  size={14}
                  className="shrink-0"
                />

                {text.officialData}

              </span>

              <a
                href={
                  sourceUrl ||
                  'https://apiweb.doa.gov.lk'
                }
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs text-[#4C956C] hover:underline"
              >

                {text.source}

                <ExternalLink
                  size={12}
                  className="shrink-0"
                />

              </a>

            </div>

          ) : (

            <div className="flex items-center gap-2 text-xs text-gray-500">

              <Info
                size={14}
                className="shrink-0"
              />

              {text.notSupplied}

            </div>

          )}

        </div>

      </div>

    </article>
  )
}