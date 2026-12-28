import {
  Sprout,
  Layers,
  LayoutGrid,
  Map,
  MapPin,
  CalendarDays,
  ArrowUpRight,
} from 'lucide-react'

import type { Dataset } from '../types/explorer'

import useTranslation from '../hooks/useTranslation'

import {
  getDatasetLabels,
  getAvailableRecordsLabel,
} from '../i18n/explorerLabels'

interface DatasetCardProps {
  dataset: Dataset
  active: boolean
  onSelect: () => void
}

const icons = {
  crops: Sprout,
  categories: Layers,
  subCategories: LayoutGrid,
  provinces: Map,
  districts: MapPin,
  seasons: CalendarDays,
}

export default function DatasetCard({
  dataset,
  active,
  onSelect,
}: DatasetCardProps) {
  const { language } = useTranslation()

  const labels = getDatasetLabels(
    dataset.id,
    language
  )

  const Icon = icons[dataset.id]

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      className={`group min-w-0 rounded-2xl border p-4 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 sm:p-5 ${
        active
          ? 'border-[#123D2B] bg-[#123D2B] text-white'
          : 'border-gray-200 bg-white text-[#123D2B] hover:border-[#4C956C]'
      }`}
    >

      <div className="mb-5 flex items-center justify-between gap-2">

        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
            active
              ? 'bg-white/10 text-[#D9ED92]'
              : 'bg-[#E8F0E3] text-[#4C956C]'
          }`}
        >
          <Icon size={23} />
        </div>

        <ArrowUpRight
          size={18}
          className={
            active
              ? 'text-[#D9ED92]'
              : 'text-gray-400'
          }
        />

      </div>

      <p
        className={`break-words text-sm font-medium leading-relaxed ${
          active ? 'text-white/70' : 'text-gray-500'
        }`}
      >
        {labels.name}
      </p>

      <h3 className="mt-2 text-3xl font-bold">
        {dataset.rows.length}
      </h3>

      <p
        className={`mt-2 text-xs leading-relaxed ${
          active ? 'text-white/60' : 'text-gray-500'
        }`}
      >
        {getAvailableRecordsLabel(language)}
      </p>

    </button>
  )
}