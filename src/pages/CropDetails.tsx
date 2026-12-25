import { Link, useParams, useLocation } from 'react-router-dom'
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
} from 'lucide-react'

import CropImage from '../components/CropImage'
import CropInfoCard from '../components/CropInfoCard'
import useCropDetails from '../hooks/useCropDetails'

export default function CropDetails() {
  const { cropId } = useParams()
  const location = useLocation()

  const { crop, loading, error, refresh } =
    useCropDetails(cropId || '')

  const backPath = location.pathname.startsWith('/dashboard')
    ? '/dashboard/crops'
    : '/crops'

  if (loading) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4">
        <LoaderCircle
          size={42}
          className="animate-spin text-[#4C956C]"
        />

        <p className="text-gray-500">
          Loading crop information...
        </p>
      </div>
    )
  }

  if (error || !crop) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-5 px-6 text-center">

        <AlertCircle size={48} className="text-red-500" />

        <h2 className="text-2xl font-bold">
          Unable to load crop details
        </h2>

        <p className="text-gray-500">
          {error || 'Crop information is unavailable.'}
        </p>

        <button
          onClick={refresh}
          className="rounded-xl bg-[#123D2B] px-6 py-3 text-white"
        >
          Try Again
        </button>

        <Link to={backPath} className="text-[#4C956C]">
          Back to Crop Explorer
        </Link>

      </div>
    )
  }

  return (
    <main className="min-h-screen bg-[#F6F8F2]">

      <div className="mx-auto max-w-7xl px-6 py-10">

        {/* Navigation */}

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

          <Link
            to={backPath}
            className="flex items-center gap-2 text-sm font-medium text-[#4C956C] hover:text-[#123D2B]"
          >
            <ArrowLeft size={18} />
            Back to Crop Explorer
          </Link>

          <button
            onClick={refresh}
            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm hover:bg-gray-50"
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
              className="min-h-[320px] lg:min-h-[420px]"
            />

            <div className="flex flex-col justify-center p-8 lg:p-12">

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
                {crop.cropId}
              </p>

              <h1 className="text-4xl font-bold text-[#123D2B] md:text-5xl">
                {crop.description}
              </h1>

              <p className="mt-3 text-xl italic text-gray-500">
                {crop.scientificName || 'Scientific name unavailable'}
              </p>

              <div className="my-7 border-t border-gray-100" />

              <div className="grid grid-cols-2 gap-6">

                <div>
                  <p className="text-sm text-gray-500">
                    Botanical Family
                  </p>

                  <p className="mt-1 font-semibold">
                    {crop.family || 'Not available'}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Subcategory
                  </p>

                  <p className="mt-1 font-semibold">
                    {crop.cropSubCategoryDTO?.description ||
                      'Not available'}
                  </p>
                </div>

              </div>

              <div className="mt-8 flex items-center gap-2 text-sm text-[#4C956C]">
                <Database size={16} />
                Official Department of Agriculture data
              </div>

            </div>

          </div>

        </section>

        {/* Environmental conditions */}

        <section className="mt-10">

          <div className="mb-5 flex items-center gap-3">
            <Leaf className="text-[#4C956C]" />

            <h2 className="text-2xl font-bold">
              Environmental Conditions
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

            <CropInfoCard
              title="Optimum Temperature"
              value={crop.optimumTemperature}
              icon={Thermometer}
            />

           <CropInfoCard
             title="Annual Rainfall"
              value={crop.annualRainfall}
                icon={Droplets}
            />

            <CropInfoCard
              title="Altitude"
              value={crop.altitude}
              icon={Mountain}
            />

            <CropInfoCard
              title="Soil Type"
              value={crop.soilTypeDTO?.description}
              icon={Layers}
            />

          </div>

        </section>

        {/* Cultivation information */}

        <section className="mt-10">

          <div className="mb-5 flex items-center gap-3">
            <Sprout className="text-[#4C956C]" />

            <h2 className="text-2xl font-bold">
              Cultivation & Harvesting
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">

            <CropInfoCard
              title="Nursery Establishment Period"
              value={crop.nurseryEstablishmentPeriod}
              icon={CalendarDays}
            />

            <CropInfoCard
              title="Harvesting"
              value={crop.harvesting}
              icon={Wheat}
            />

          </div>

        </section>

        {/* Additional information */}

        <section className="mt-10">

          <h2 className="mb-5 text-2xl font-bold">
            Additional Crop Information
          </h2>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

            {[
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
            ].map((item) => (

              <div
                key={item.label}
                className="flex items-center justify-between gap-4 border-b border-gray-100 py-5 last:border-0"
              >

                <span className="font-medium">
                  {item.label}
                </span>

                <span
                  className={`rounded-full px-4 py-1.5 text-sm font-medium ${
                    item.value === true
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-600'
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

        {/* Data source */}

        <section className="mt-10 rounded-2xl bg-[#123D2B] p-7 text-white">

          <div className="flex items-center gap-3">

            <Database
              size={24}
              className="text-[#D9ED92]"
            />

            <h2 className="text-xl font-semibold">
              Official Data Source
            </h2>

          </div>

          <p className="mt-3 text-sm leading-relaxed text-white/70">
            Agricultural information is retrieved from the
            CROPIX API provided by the Department of
            Agriculture, Sri Lanka. Information that is not
            supplied by the API is marked as unavailable.
          </p>

          <a
            href="https://apiweb.doa.gov.lk"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block rounded-lg bg-[#D9ED92] px-5 py-3 text-sm font-semibold text-[#123D2B]"
          >
            Visit Official API Portal
          </a>

        </section>

      </div>

    </main>
  )
}