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

import CropImage from '../components/CropImage'
import CropInfoCard from '../components/CropInfoCard'
import useCropDetails from '../hooks/useCropDetails'

import {
  resolveCropValue,
  getDataCompleteness,
} from '../utils/cropDataUtils'

export default function CropDetails() {
  const { cropId } = useParams()
  const location = useLocation()

  const { crop, loading, error, refresh } =
    useCropDetails(cropId || '')

  const backPath = location.pathname.startsWith('/dashboard')
    ? '/dashboard/crops'
    : '/crops'

  // Loading state

  if (loading) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4">

        <LoaderCircle
          size={44}
          className="animate-spin text-[#4C956C]"
        />

        <h2 className="text-xl font-semibold text-[#123D2B]">
          Loading Crop Information
        </h2>

        <p className="text-sm text-gray-500">
          Retrieving official agricultural data...
        </p>

      </div>
    )
  }

  // Error state

  if (error || !crop) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-5 px-6 text-center">

        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-50">

          <AlertCircle
            size={42}
            className="text-red-500"
          />

        </div>

        <h2 className="text-2xl font-bold text-[#123D2B]">
          Unable to load crop details
        </h2>

        <p className="max-w-md text-gray-500">
          {error || 'Crop information is unavailable.'}
        </p>

        <button
          onClick={refresh}
          className="flex items-center gap-2 rounded-xl bg-[#123D2B] px-6 py-3 text-white transition-colors hover:bg-[#4C956C]"
        >
          <RefreshCw size={17} />
          Try Again
        </button>

        <Link
          to={backPath}
          className="text-sm font-medium text-[#4C956C] hover:underline"
        >
          Back to Crop Explorer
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
      label: 'Multiple Harvests',
      value: crop.isMultiPick,
    },
    {
      label: 'Microgreen Available',
      value: crop.microGreenAvailable,
    },
    {
      label: 'Plantation Crop',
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
            <ArrowLeft size={18} />
            Back to Crop Explorer
          </Link>

          <button
            onClick={refresh}
            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm transition-colors hover:bg-gray-50"
          >
            <RefreshCw size={16} />
            Refresh Data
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

            <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-12">

              <div className="mb-5 flex flex-wrap gap-2">

                <span className="rounded-full bg-[#E8F0E3] px-4 py-2 text-xs font-semibold text-[#4C956C]">

                  {crop.cropSubCategoryDTO?.cropCategoryDTO?.description ||
                    'Agricultural Crop'}

                </span>

                <span className="rounded-full bg-[#123D2B] px-4 py-2 text-xs font-semibold text-white">

                  {crop.cropType || 'Unclassified'}

                </span>

              </div>

              <p className="mb-3 text-sm font-semibold tracking-widest text-[#4C956C]">
                CROP ID: {crop.cropId}
              </p>

              <h1 className="break-words text-4xl font-bold text-[#123D2B] md:text-5xl">
                {crop.description}
              </h1>

              <p className="mt-3 text-xl italic text-gray-500">
                {crop.scientificName ||
                  'Scientific name unavailable'}
              </p>

              <div className="my-7 border-t border-gray-100" />

              <div className="grid grid-cols-2 gap-6">

                <div>

                  <p className="text-sm text-gray-500">
                    Botanical Family
                  </p>

                  <p className="mt-1 break-words font-semibold text-[#123D2B]">
                    {crop.family || 'Not available'}
                  </p>

                </div>

                <div>

                  <p className="text-sm text-gray-500">
                    Subcategory
                  </p>

                  <p className="mt-1 break-words font-semibold text-[#123D2B]">
                    {crop.cropSubCategoryDTO?.description ||
                      'Not available'}
                  </p>

                </div>

              </div>

              <div className="mt-8 flex items-center gap-2 text-sm text-[#4C956C]">

                <ShieldCheck size={18} />

                <span>
                  Official Department of Agriculture crop record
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
                  className="text-[#4C956C]"
                />

                <h2 className="text-lg font-semibold text-[#123D2B]">
                  Official Data Availability
                </h2>

              </div>

              <p className="mt-2 text-sm text-gray-500">
                Availability of nine agricultural information fields
              </p>

            </div>

            <span className="text-4xl font-bold text-[#4C956C]">
              {completeness}%
            </span>

          </div>

          <div
            className="mt-6 h-3 overflow-hidden rounded-full bg-gray-100"
            role="progressbar"
            aria-label="Official API data availability"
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

                <CircleCheck size={17} />

                Available

              </div>

              <p className="mt-2 text-3xl font-bold text-green-800">
                {officialCount}
              </p>

              <p className="mt-1 text-xs text-green-700">
                Official API fields
              </p>

            </div>

            <div className="rounded-xl bg-gray-50 p-4 sm:p-5">

              <div className="flex items-center gap-2 text-sm text-gray-600">

                <Info size={17} />

                Unavailable

              </div>

              <p className="mt-2 text-3xl font-bold text-gray-700">
                {unavailableCount}
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Missing API fields
              </p>

            </div>

          </div>

          <div className="mt-5 flex items-start gap-3 rounded-xl bg-[#F6F8F2] p-4">

            <Info
              size={18}
              className="mt-0.5 shrink-0 text-[#4C956C]"
            />

            <p className="text-sm leading-relaxed text-gray-600">
              This indicator measures the availability of
              nine agricultural information fields, not
              scientific accuracy. Missing values are not
              estimated or manually generated.
            </p>

          </div>

        </section>

        {/* Environmental conditions */}

        <section className="mt-10">

          <div className="mb-5 flex items-center gap-3">

            <Leaf
              size={25}
              className="text-[#4C956C]"
            />

            <h2 className="text-2xl font-bold text-[#123D2B]">
              Environmental Conditions
            </h2>

          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

            <CropInfoCard
              title="Optimum Temperature"
              icon={Thermometer}
              {...temperature}
            />

            <CropInfoCard
              title="Annual Rainfall"
              icon={Droplets}
              {...rainfall}
            />

            <CropInfoCard
              title="Altitude"
              icon={Mountain}
              {...altitude}
            />

            <CropInfoCard
              title="Soil Type"
              icon={Layers}
              {...soil}
            />

          </div>

        </section>

        {/* Soil requirements */}

        <section className="mt-10">

          <div className="mb-5 flex items-center gap-3">

            <Layers
              size={25}
              className="text-[#4C956C]"
            />

            <h2 className="text-2xl font-bold text-[#123D2B]">
              Soil Requirements
            </h2>

          </div>

          <div className="grid gap-5 sm:grid-cols-2">

            <CropInfoCard
              title="Soil pH Range"
              icon={FlaskConical}
              {...soilPH}
            />

            <CropInfoCard
              title="Soil Characteristics"
              icon={Layers}
              {...soilCharacteristics}
            />

          </div>

        </section>

        {/* Cultivation and harvesting */}

        <section className="mt-10">

          <div className="mb-5 flex items-center gap-3">

            <Sprout
              size={25}
              className="text-[#4C956C]"
            />

            <h2 className="text-2xl font-bold text-[#123D2B]">
              Cultivation & Harvesting
            </h2>

          </div>

          <div className="grid gap-5 sm:grid-cols-2">

            <CropInfoCard
              title="Nursery Establishment Period"
              icon={CalendarDays}
              {...nursery}
            />

            <CropInfoCard
              title="Harvesting"
              icon={Wheat}
              {...harvesting}
            />

          </div>

        </section>

        {/* Cultivation regions */}

        <section className="mt-10">

          <div className="mb-5 flex items-center gap-3">

            <MapPin
              size={25}
              className="text-[#4C956C]"
            />

            <h2 className="text-2xl font-bold text-[#123D2B]">
              Suitable Cultivation Regions
            </h2>

          </div>

          <CropInfoCard
            title="Suitable Cultivation Areas"
            icon={MapPin}
            {...cultivationAreas}
          />

        </section>

        {/* Reported crop pests */}

        <section className="mt-10">

          <div className="mb-5 flex items-center gap-3">

            <ShieldCheck
              size={25}
              className="text-[#4C956C]"
            />

            <h2 className="text-2xl font-bold text-[#123D2B]">
              Reported Crop Pests
            </h2>

          </div>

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
                      'Scientific name unavailable'}
                  </p>

                  <div className="mt-4 flex items-center gap-2 border-t border-gray-100 pt-3 text-xs text-green-700">

                    <Database size={13} />

                    Official API data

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
                    No pest records provided
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-gray-500">
                    The official API has not supplied pest
                    records for this crop. This does not
                    mean the crop is free from pests.
                  </p>

                </div>

              </div>

            </div>

          )}

        </section>

        {/* Additional information */}

        <section className="mt-10">

          <div className="mb-5 flex items-center gap-3">

            <Info
              size={25}
              className="text-[#4C956C]"
            />

            <h2 className="text-2xl font-bold text-[#123D2B]">
              Additional Crop Information
            </h2>

          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

            {additionalInformation.map((item) => (

              <div
                key={item.label}
                className="flex items-center justify-between gap-4 border-b border-gray-100 py-5 last:border-0"
              >

                <span className="text-sm font-medium text-[#123D2B] sm:text-base">
                  {item.label}
                </span>

                <span
                  className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-medium sm:text-sm ${
                    item.value === true
                      ? 'bg-green-100 text-green-700'
                      : item.value === false
                        ? 'bg-gray-100 text-gray-700'
                        : 'bg-amber-50 text-amber-700'
                  }`}
                >

                  {item.value === true
                    ? 'Yes'
                    : item.value === false
                      ? 'No'
                      : 'Not available'}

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

              <p className="text-xs font-medium uppercase tracking-widest text-[#D9ED92]">
                Agricultural Intelligence
              </p>

              <h2 className="mt-1 text-xl font-semibold">
                Official Data Source
              </h2>

            </div>

          </div>

          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-white/70">
            All agricultural information displayed on this
            page is retrieved from the CROPIX API provided
            by the Department of Agriculture, Sri Lanka.
            Information that is not supplied by the API is
            clearly marked as unavailable.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">

            <div className="rounded-xl border border-white/10 bg-white/5 p-4">

              <p className="text-xs text-white/60">
                Data Provider
              </p>

              <p className="mt-2 text-sm font-semibold">
                Department of Agriculture, Sri Lanka
              </p>

            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-4">

              <p className="text-xs text-white/60">
                Data Integration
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
              Official API Portal
              <ExternalLink size={15} />
            </a>

            <a
              href="https://doa.gov.lk"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              Department of Agriculture
              <ExternalLink size={15} />
            </a>

          </div>

        </section>

        {/* Bottom navigation */}

        <div className="mt-10 flex justify-center">

          <Link
            to={backPath}
            className="inline-flex items-center gap-2 rounded-xl bg-[#123D2B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#4C956C]"
          >
            <ArrowLeft size={17} />
            Explore More Crops
          </Link>

        </div>

      </div>

    </main>
  )
}