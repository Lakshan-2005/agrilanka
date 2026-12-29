import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

import {
  ArrowUpRight,
  Sprout,
  Thermometer,
  Droplets,
} from 'lucide-react'

import type { Crop } from '../types/crop'
import useTranslation from '../hooks/useTranslation'
import { cropTranslations } from '../i18n/cropTranslations'

interface CropCardProps {
  crop: Crop
  onSelect?: (crop: Crop) => void
}

export default function CropCard({
  crop,
}: CropCardProps) {
  const [imageFailed, setImageFailed] = useState(false)

  const { language } = useTranslation()
  const text = cropTranslations[language]

  const location = useLocation()

  const basePath = location.pathname.startsWith('/dashboard')
    ? '/dashboard/crops'
    : '/crops'

  const category =
    crop.cropSubCategoryDTO?.cropCategoryDTO?.description ||
    text.uncategorized

  return (
    <article className="crop-card group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Crop image */}

      <div className="relative h-52 overflow-hidden bg-[#E8F0E3]">

        {crop.presignedUrl && !imageFailed ? (

          <img
            src={crop.presignedUrl}
            alt={crop.description}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

        ) : (

          <div className="flex h-full flex-col items-center justify-center gap-3 px-4 text-center">

            <Sprout
              size={72}
              strokeWidth={1}
              className="text-[#4C956C]"
            />

            <span className="text-xs text-[#4C956C]">
              {text.imageUnavailable}
            </span>

          </div>

        )}

        {/* Category badge */}

        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#123D2B]">

          {category}

        </span>

        {/* Crop type badge */}

        {crop.cropType && (

          <span className="absolute bottom-3 right-3 rounded-full bg-[#123D2B]/90 px-3 py-1 text-xs text-white">

            {crop.cropType}

          </span>

        )}

      </div>

      {/* Crop information */}

      <div className="flex flex-1 flex-col p-5">

        <p className="mb-2 text-xs font-semibold tracking-wider text-[#4C956C]">

          {crop.cropId}

        </p>

        <h3 className="break-words text-xl font-bold text-[#123D2B]">

          {crop.description}

        </h3>

        <p className="mt-1 min-h-5 text-sm italic text-gray-500">

          {crop.scientificName ||
            text.scientificUnavailable}

        </p>

        {/* Environmental information */}

        <div className="mt-5 mb-5 flex-1 space-y-3 border-t border-gray-100 pt-4">

          <div className="flex items-center gap-2 text-sm text-gray-600">

            <Thermometer
              size={17}
              className="shrink-0 text-[#4C956C]"
            />

            <span className="leading-relaxed">

              {crop.optimumTemperature ||
                text.temperatureUnavailable}

            </span>

          </div>

          <div className="flex items-center gap-2 text-sm text-gray-600">

            <Droplets
              size={17}
              className="shrink-0 text-[#4C956C]"
            />

            <span className="leading-relaxed">

              {crop.annualRainfall ||
                text.rainfallUnavailable}

            </span>

          </div>

        </div>

        {/* Navigate to crop details */}

        <Link
          to={`${basePath}/${encodeURIComponent(crop.cropId)}`}
          className="mt-auto flex w-full items-center justify-between gap-3 rounded-xl bg-[#F0F7ED] px-4 py-3 text-sm font-semibold text-[#123D2B] transition-colors duration-300 hover:bg-[#123D2B] hover:text-white"
        >

          {text.viewDetails}

          <ArrowUpRight
            size={17}
            className="shrink-0"
          />

        </Link>

      </div>

    </article>
  )
}