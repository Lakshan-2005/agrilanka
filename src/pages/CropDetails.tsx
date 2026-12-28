import {
  Link,
  useParams,
  useLocation,
} from 'react-router-dom'

import {
  ArrowLeft,
  Sprout,
  Thermometer,
  Droplets,
  Mountain,
  Layers,
  CalendarDays,
  Wheat,
  Leaf,
  RefreshCw,
  AlertCircle,
  Database,
  LoaderCircle,
  MapPin,
  FlaskConical,
  ShieldCheck,
  ExternalLink,
  Info,
  CircleCheck,
} from 'lucide-react'

import type { LucideIcon } from 'lucide-react'

import CropImage from '../components/CropImage'
import CropInfoCard from '../components/CropInfoCard'

import useCropDetails from '../hooks/useCropDetails'
import useTranslation from '../hooks/useTranslation'

import {
  cropDetailsTranslations,
} from '../i18n/cropDetailsTranslations'

import {
  resolveCropValue,
  getDataCompleteness,
} from '../utils/cropDataUtils'

export default function CropDetails() {
  const { cropId } = useParams()
  const location = useLocation()

  const { language } = useTranslation()
  const text = cropDetailsTranslations[language]

  const { crop, loading, error, refresh } =
    useCropDetails(cropId || '')

  const backPath = location.pathname.startsWith('/dashboard')
    ? '/dashboard/crops'
    : '/crops'

  // Loading state

  if (loading) {
    return (
      <div
        role="status"
        className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-6 text-center"
      >

        <LoaderCircle
          size={44}
          className="animate-spin text-[#4C956C]"
        />

        <h2 className="text-xl font-semibold text-[#123D2B]">
          {text.loading}
        </h2>

        <p className="text-sm text-gray-500">
          {text.retrieving}
        </p>

      </div>
    )
  }

  // Error state

  if (error || !crop) {
    return (
      <div
        role="alert"
        className="flex min-h-[70vh] flex-col items-center justify-center gap-5 px-6 text-center"
      >

        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-50">

          <AlertCircle
            size={42}
            className="text-red-500"
          />

        </div>

        <h2 className="text-2xl font-bold text-[#123D2B]">
          {text.error}
        </h2>

        <p className="max-w-md text-gray-500">
          {text.unavailable}
        </p>

        <button
          type="button"
          onClick={refresh}
          className="flex items-center gap-2 rounded-xl bg-[#123D2B] px-6 py-3 text-white transition-colors hover:bg-[#4C956C]"
        >

          <RefreshCw size={17} />

          {text.retry}

        </button>

        <Link
          to={backPath}
          className="text-sm font-medium text-[#4C956C] hover:underline"
        >
          {text.back}
        </Link>

      </div>
    )
  }

  // Official API values

  const temperature = resolveCropValue(
    crop.cropId,
    'optimumTemperature',
    crop.optimumTemperature
  )

  const rainfall = resolveCropValue(
    crop.cropId,
    'annualRainfall',
    crop.annualRainfall
  )

  const altitude = resolveCropValue(
    crop.cropId,
    'altitude',
    crop.altitude
  )

  const soil = resolveCropValue(
    crop.cropId,
    'soilType',
    crop.soilTypeDTO?.description
  )

  const nursery = resolveCropValue(
    crop.cropId,
    'nurseryEstablishmentPeriod',
    crop.nurseryEstablishmentPeriod
  )

  const harvesting = resolveCropValue(
    crop.cropId,
    'harvesting',
    crop.harvesting
  )

  const cultivationAreas = resolveCropValue(
    crop.cropId,
    'suitableCultivationAreas',
    crop.suitableCultivationAreas
  )

  const soilPH = resolveCropValue(
    crop.cropId,
    'soilPhRange',
    crop.soilPhRange
  )

  const soilCharacteristics = resolveCropValue(
    crop.cropId,
    'soilCharacteristics',
    crop.soilCharacteristics
  )

  // API data completeness

  const informationFields = [
    temperature,
    rainfall,
    altitude,
    soil,
    nursery,
    harvesting,
    cultivationAreas,
    soilPH,
    soilCharacteristics,
  ]

  const completeness =
    getDataCompleteness(informationFields)

  const officialCount = informationFields.filter(
    (item) => item.source === 'official'
  ).length

  const unavailableCount =
    informationFields.length - officialCount

  const pests = (crop.cropPestDTOList || []).filter(
    (pest) => pest.pestName?.trim()
  )

  const additionalInformation = [
    {
      label: text.multipleHarvests,
      value: crop.isMultiPick,
    },
    {
      label: text.microgreen,
      value: crop.microGreenAvailable,
    },
    {
      label: text.plantation,
      value: crop.isPlantationCrop,
    },
  ]

  return (
    <main className="min-h-screen bg-[#F6F8F2]">

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">

        {/* Navigation */}

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

          <Link
            to={backPath}
            className="flex items-center gap-2 text-sm font-medium text-[#4C956C] transition-colors hover:text-[#123D2B]"
          >

            <ArrowLeft
              size={18}
              className="shrink-0"
            />

            {text.back}

          </Link>

          <button
            type="button"
            onClick={refresh}
            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm transition-colors hover:bg-gray-50"
          >

            <RefreshCw size={16} />

            {text.refresh}

          </button>

        </div>

        {/* Crop overview */}

        <section className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">

          <div className="grid lg:grid-cols-2">

            <CropImage
              src={crop.presignedUrl || undefined}
              alt={crop.description}
              className="min-h-[300px] lg:min-h-[450px]"
            />

            <div className="min-w-0 flex flex-col justify-center p-6 sm:p-8 lg:p-12">

              <div className="mb-5 flex flex-wrap gap-2">

                <span className="rounded-full bg-[#E8F0E3] px-4 py-2 text-xs font-semibold text-[#4C956C]">

                  {crop.cropSubCategoryDTO?.cropCategoryDTO?.description ||
                    text.agriculturalCrop}

                </span>

                <span className="rounded-full bg-[#123D2B] px-4 py-2 text-xs font-semibold text-white">

                  {crop.cropType ||
                    text.unclassified}

                </span>

              </div>

              <p className="mb-3 text-sm font-semibold text-[#4C956C]">

                {text.cropId}: {crop.cropId}

              </p>

              <h1 className="break-words text-4xl font-bold text-[#123D2B] md:text-5xl">

                {crop.description}

              </h1>

              <p className="mt-3 text-xl italic text-gray-500">

                {crop.scientificName ||
                  text.scientificUnavailable}

              </p>

              <div className="my-7 border-t border-gray-100" />

              <div className="grid grid-cols-2 gap-6">

                <div>

                  <p className="text-sm text-gray-500">
                    {text.family}
                  </p>

                  <p className="mt-1 break-words font-semibold text-[#123D2B]">

                    {crop.family ||
                      text.notAvailable}

                  </p>

                </div>

                <div>

                  <p className="text-sm text-gray-500">
                    {text.subcategory}
                  </p>

                  <p className="mt-1 break-words font-semibold text-[#123D2B]">

                    {crop.cropSubCategoryDTO?.description ||
                      text.notAvailable}

                  </p>

                </div>

              </div>

              <div className="mt-8 flex items-center gap-2 text-sm text-[#4C956C]">

                <ShieldCheck
                  size={18}
                  className="shrink-0"
                />

                <span>
                  {text.officialRecord}
                </span>

              </div>

            </div>

          </div>

        </section>

        {/* API data completeness */}

        <section className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

          <div className="flex flex-wrap items-center justify-between gap-4">

            <div>

              <div className="flex items-center gap-2">

                <Database
                  size={22}
                  className="shrink-0 text-[#4C956C]"
                />

                <h2 className="text-lg font-semibold text-[#123D2B]">

                  {text.availability}

                </h2>

              </div>

              <p className="mt-2 text-sm leading-relaxed text-gray-500">

                {text.availabilityDescription}

              </p>

            </div>

            <span className="text-4xl font-bold text-[#4C956C]">

              {completeness}%

            </span>

          </div>

          <div
            className="mt-6 h-3 overflow-hidden rounded-full bg-gray-100"
            role="progressbar"
            aria-label={text.availability}
            aria-valuenow={completeness}
            aria-valuemin={0}
            aria-valuemax={100}
          >

            <div
              className="h-full rounded-full bg-gradient-to-r from-[#123D2B] to-[#4C956C] transition-all duration-700"
              style={{
                width: `${completeness}%`,
              }}
            />

          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">

            <div className="rounded-xl bg-green-50 p-4 sm:p-5">

              <div className="flex items-center gap-2 text-sm text-green-700">

                <CircleCheck
                  size={17}
                  className="shrink-0"
                />

                {text.available}

              </div>

              <p className="mt-2 text-3xl font-bold text-green-800">

                {officialCount}

              </p>

              <p className="mt-1 text-xs text-green-700">

                {text.officialFields}

              </p>

            </div>

            <div className="rounded-xl bg-gray-50 p-4 sm:p-5">

              <div className="flex items-center gap-2 text-sm text-gray-600">

                <Info
                  size={17}
                  className="shrink-0"
                />

                {text.missing}

              </div>

              <p className="mt-2 text-3xl font-bold text-gray-700">

                {unavailableCount}

              </p>

              <p className="mt-1 text-xs text-gray-500">

                {text.missingFields}

              </p>

            </div>

          </div>

          <div className="mt-5 flex items-start gap-3 rounded-xl bg-[#F6F8F2] p-4">

            <Info
              size={18}
              className="mt-0.5 shrink-0 text-[#4C956C]"
            />

            <p className="text-sm leading-relaxed text-gray-600">

              {text.completenessNote}

            </p>

          </div>

        </section>

        {/* Environmental conditions */}

        <section className="mt-10">

          <SectionHeading
            icon={Leaf}
            title={text.environmental}
          />

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

            <CropInfoCard
              title={text.temperature}
              icon={Thermometer}
              {...temperature}
            />

            <CropInfoCard
              title={text.rainfall}
              icon={Droplets}
              {...rainfall}
            />

            <CropInfoCard
              title={text.altitude}
              icon={Mountain}
              {...altitude}
            />

            <CropInfoCard
              title={text.soilType}
              icon={Layers}
              {...soil}
            />

          </div>

        </section>

        {/* Soil requirements */}

        <section className="mt-10">

          <SectionHeading
            icon={Layers}
            title={text.soilRequirements}
          />

          <div className="grid gap-5 sm:grid-cols-2">

            <CropInfoCard
              title={text.soilPH}
              icon={FlaskConical}
              {...soilPH}
            />

            <CropInfoCard
              title={text.soilCharacteristics}
              icon={Layers}
              {...soilCharacteristics}
            />

          </div>

        </section>

        {/* Cultivation and harvesting */}

        <section className="mt-10">

          <SectionHeading
            icon={Sprout}
            title={text.cultivation}
          />

          <div className="grid gap-5 sm:grid-cols-2">

            <CropInfoCard
              title={text.nursery}
              icon={CalendarDays}
              {...nursery}
            />

            <CropInfoCard
              title={text.harvesting}
              icon={Wheat}
              {...harvesting}
            />

          </div>

        </section>

        {/* Cultivation regions */}

        <section className="mt-10">

          <SectionHeading
            icon={MapPin}
            title={text.regions}
          />

          <CropInfoCard
            title={text.areas}
            icon={MapPin}
            {...cultivationAreas}
          />

        </section>

        {/* Reported crop pests */}

        <section className="mt-10">

          <SectionHeading
            icon={ShieldCheck}
            title={text.pests}
          />

          {pests.length > 0 ? (

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

              {pests.map((pest) => (

                <article
                  key={pest.id}
                  className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
                >

                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50">

                    <AlertCircle
                      size={22}
                      className="text-amber-600"
                    />

                  </div>

                  <h3 className="font-semibold text-[#123D2B]">

                    {pest.pestName}

                  </h3>

                  <p className="mt-2 text-sm italic text-gray-500">

                    {pest.scientificName ||
                      text.scientificUnavailable}

                  </p>

                  <div className="mt-4 flex items-center gap-2 border-t border-gray-100 pt-3 text-xs text-green-700">

                    <Database
                      size={13}
                      className="shrink-0"
                    />

                    {text.officialData}

                  </div>

                </article>

              ))}

            </div>

          ) : (

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

              <div className="flex items-start gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gray-100">

                  <Info
                    size={24}
                    className="text-gray-400"
                  />

                </div>

                <div>

                  <h3 className="font-semibold text-gray-600">

                    {text.noPests}

                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-gray-500">

                    {text.pestNote}

                  </p>

                </div>

              </div>

            </div>

          )}

        </section>

        {/* Additional information */}

        <section className="mt-10">

          <SectionHeading
            icon={Info}
            title={text.additional}
          />

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

            {additionalInformation.map((item) => (

              <div
                key={item.label}
                className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 py-5 last:border-0"
              >

                <span className="text-sm font-medium text-[#123D2B] sm:text-base">

                  {item.label}

                </span>

                <span
                  className={`rounded-full px-4 py-1.5 text-xs font-medium sm:text-sm ${
                    item.value === true
                      ? 'bg-green-100 text-green-700'
                      : item.value === false
                        ? 'bg-gray-100 text-gray-700'
                        : 'bg-amber-50 text-amber-700'
                  }`}
                >

                  {item.value === true
                    ? text.yes
                    : item.value === false
                      ? text.no
                      : text.notAvailable}

                </span>

              </div>

            ))}

          </div>

        </section>

        {/* Official data source */}

        <section className="mt-10 overflow-hidden rounded-3xl bg-[#123D2B] p-7 text-white sm:p-9">

          <div className="flex items-center gap-3">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">

              <Database
                size={25}
                className="text-[#D9ED92]"
              />

            </div>

            <div>

              <p className="text-xs font-medium text-[#D9ED92]">

                {text.intelligence}

              </p>

              <h2 className="mt-1 text-xl font-semibold">

                {text.officialSource}

              </h2>

            </div>

          </div>

          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-white/70">

            {text.sourceDescription}

          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">

            <div className="rounded-xl border border-white/10 bg-white/5 p-4">

              <p className="text-xs text-white/60">

                {text.provider}

              </p>

              <p className="mt-2 text-sm font-semibold">

                {text.department}

              </p>

            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-4">

              <p className="text-xs text-white/60">

                {text.integration}

              </p>

              <p className="mt-2 text-sm font-semibold">

                CROPIX REST API

              </p>

            </div>

          </div>

          <div className="mt-6 flex flex-wrap gap-3">

            <a
              href="https://apiweb.doa.gov.lk"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#D9ED92] px-5 py-3 text-sm font-semibold text-[#123D2B] transition-colors hover:bg-white"
            >

              {text.apiPortal}

              <ExternalLink
                size={15}
                className="shrink-0"
              />

            </a>

            <a
              href="https://doa.gov.lk"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >

              {text.departmentWebsite}

              <ExternalLink
                size={15}
                className="shrink-0"
              />

            </a>

          </div>

        </section>

        {/* Bottom navigation */}

        <div className="mt-10 flex justify-center">

          <Link
            to={backPath}
            className="inline-flex items-center gap-2 rounded-xl bg-[#123D2B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#4C956C]"
          >

            <ArrowLeft
              size={17}
              className="shrink-0"
            />

            {text.exploreMore}

          </Link>

        </div>

      </div>

    </main>
  )
}

function SectionHeading({
  icon: Icon,
  title,
}: {
  icon: LucideIcon
  title: string
}) {
  return (

    <div className="mb-5 flex items-center gap-3">

      <Icon
        size={25}
        className="shrink-0 text-[#4C956C]"
      />

      <h2 className="text-2xl font-bold leading-relaxed text-[#123D2B]">

        {title}

      </h2>

    </div>

  )
}