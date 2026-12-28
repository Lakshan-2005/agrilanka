import { useMemo, useState } from 'react'

import {
  Search,
  Sprout,
  Layers,
  Grid2X2,
  RefreshCw,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

import useCrops from '../hooks/useCrops'
import useTranslation from '../hooks/useTranslation'
import CropCard from '../components/CropCard'
import { cropTranslations } from '../i18n/cropTranslations'

const PAGE_SIZE = 12

export default function Crops() {
  const { language } = useTranslation()
  const text = cropTranslations[language]

  const {
    crops,
    categories,
    subCategories,
    loading,
    error,
    refresh,
  } = useCrops()

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [cropType, setCropType] = useState('')
  const [sort, setSort] = useState('default')
  const [page, setPage] = useState(1)

  const cropTypes = useMemo(() => {
    return Array.from(
      new Set(
        crops
          .map((crop) => crop.cropType)
          .filter(Boolean)
      )
    ).sort()
  }, [crops])

  const filteredCrops = useMemo(() => {
    const query = search.trim().toLowerCase()

    const result = crops.filter((crop) => {
      const matchesSearch = [
        crop.description,
        crop.scientificName,
        crop.cropId,
      ].some((value) =>
        value?.toLowerCase().includes(query)
      )

      const matchesCategory =
        !category ||
        crop.cropSubCategoryDTO?.cropCategoryDTO
          ?.categoryId === category

      const matchesType =
        !cropType || crop.cropType === cropType

      return (
        matchesSearch &&
        matchesCategory &&
        matchesType
      )
    })

    if (sort === 'az') {
      result.sort((a, b) =>
        a.description.localeCompare(b.description)
      )
    }

    if (sort === 'za') {
      result.sort((a, b) =>
        b.description.localeCompare(a.description)
      )
    }

    return result
  }, [crops, search, category, cropType, sort])

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCrops.length / PAGE_SIZE)
  )

  const currentPage = Math.min(page, totalPages)

  const visibleCrops = filteredCrops.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  )

  function resetFilters() {
    setSearch('')
    setCategory('')
    setCropType('')
    setSort('default')
    setPage(1)
  }

  const statistics = [
    {
      label: text.totalCrops,
      value: crops.length,
      icon: Sprout,
    },
    {
      label: text.categories,
      value: categories.length,
      icon: Layers,
    },
    {
      label: text.subcategories,
      value: subCategories.length,
      icon: Grid2X2,
    },
  ]

  return (
    <main className="min-h-screen bg-[#F6F8F2]">

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">

        {/* Page header */}

        <div className="mb-8 flex flex-wrap items-center justify-between gap-5">

          <div className="min-w-0">

            <p className="mb-2 text-xs font-bold text-[#4C956C]">
              {text.tagline}
            </p>

            <h1 className="break-words text-4xl font-bold text-[#123D2B] md:text-5xl">
              {text.heading}
            </h1>

            <p className="mt-3 leading-relaxed text-gray-500">
              {text.description}
            </p>

          </div>

          <button
            type="button"
            onClick={refresh}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-[#123D2B] hover:bg-green-50 disabled:opacity-50"
          >

            <RefreshCw
              size={17}
              className={loading ? 'animate-spin' : ''}
            />

            {text.refresh}

          </button>

        </div>

        {/* Statistics */}

        <div className="mb-8 grid gap-4 sm:grid-cols-3">

          {statistics.map((stat) => (

            <div
              key={stat.label}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >

              <div className="mb-4 flex items-center justify-between">

                <div className="rounded-xl bg-green-50 p-3 text-[#4C956C]">
                  <stat.icon size={23} />
                </div>

                <span className="text-xs font-medium text-[#4C956C]">
                  {text.apiData}
                </span>

              </div>

              <h2 className="text-3xl font-bold text-[#123D2B]">

                {loading || error
                  ? '—'
                  : String(stat.value).padStart(2, '0')}

              </h2>

              <p className="mt-2 text-sm leading-relaxed text-gray-500">
                {stat.label}
              </p>

            </div>

          ))}

        </div>

        {/* Filters */}

        <section className="mb-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

          <h2 className="text-xl font-bold text-[#123D2B]">
            {text.explorer}
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            {text.explorerDescription}
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">

            <div className="relative min-w-0">

              <Search
                size={18}
                className="absolute left-3 top-3.5 text-gray-400"
              />

              <input
                type="search"
                aria-label={text.search}
                placeholder={text.searchPlaceholder}
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value)
                  setPage(1)
                }}
                className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-[#4C956C]"
              />

            </div>

            <select
              aria-label={text.category}
              value={category}
              onChange={(e) => {
                setCategory(e.target.value)
                setPage(1)
              }}
              className="min-w-0 w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-[#4C956C]"
            >

              <option value="">
                {text.allCategories}
              </option>

              {categories.map((item) => (

                <option
                  key={item.id}
                  value={item.categoryId}
                >
                  {item.description}
                </option>

              ))}

            </select>

            <select
              aria-label={text.cropType}
              value={cropType}
              onChange={(e) => {
                setCropType(e.target.value)
                setPage(1)
              }}
              className="min-w-0 w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-[#4C956C]"
            >

              <option value="">
                {text.allTypes}
              </option>

              {cropTypes.map((type) => (

                <option key={type} value={type}>
                  {type}
                </option>

              ))}

            </select>

            <select
              aria-label={text.sort}
              value={sort}
              onChange={(e) => {
                setSort(e.target.value)
                setPage(1)
              }}
              className="min-w-0 w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-[#4C956C]"
            >

              <option value="default">
                {text.defaultOrder}
              </option>

              <option value="az">
                {text.ascending}
              </option>

              <option value="za">
                {text.descending}
              </option>

            </select>

          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">

            <p
              aria-live="polite"
              className="text-sm text-gray-500"
            >

              {loading
                ? text.loading
                : error
                  ? text.unavailable
                  : text.showing(
                      filteredCrops.length,
                      crops.length
                    )}

            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="text-sm font-medium text-[#4C956C] hover:underline"
            >
              {text.clear}
            </button>

          </div>

        </section>

        {/* Loading state */}

        {loading && (

          <div
            role="status"
            aria-label={text.loading}
            className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
          >

            {Array.from({ length: 6 }, (_, index) => (

              <div
                key={index}
                className="animate-pulse overflow-hidden rounded-2xl border border-gray-200 bg-white"
              >

                <div className="h-52 bg-gray-200" />

                <div className="space-y-4 p-5">

                  <div className="h-5 w-2/3 rounded bg-gray-200" />

                  <div className="h-4 w-1/2 rounded bg-gray-100" />

                  <div className="h-4 rounded bg-gray-100" />

                  <div className="h-10 rounded-xl bg-gray-100" />

                </div>

              </div>

            ))}

          </div>

        )}

        {/* Error state */}

        {!loading && error && (

          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 p-10 text-center"
          >

            <AlertCircle
              size={40}
              className="mx-auto mb-4 text-red-500"
            />

            <h3 className="text-lg font-bold text-red-800">
              {text.error}
            </h3>

            <p className="mt-2 text-sm text-red-600">
              {error}
            </p>

            <button
              type="button"
              onClick={refresh}
              className="mt-5 rounded-xl bg-[#123D2B] px-5 py-3 text-white"
            >
              {text.retry}
            </button>

          </div>

        )}

        {/* Empty state */}

        {!loading &&
          !error &&
          filteredCrops.length === 0 && (

          <div className="rounded-2xl border border-gray-200 bg-white p-12 text-center">

            <Sprout
              size={48}
              className="mx-auto mb-4 text-[#4C956C]"
            />

            <h3 className="text-xl font-bold text-[#123D2B]">
              {text.empty}
            </h3>

            <p className="mt-2 text-gray-500">
              {text.emptyDescription}
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-xl bg-[#123D2B] px-5 py-3 text-white"
            >
              {text.reset}
            </button>

          </div>

        )}

        {/* Crop cards */}

        {!loading && !error && (

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">

            {visibleCrops.map((crop) => (

              <CropCard
                key={`${crop.id}-${crop.presignedUrl || ''}`}
                crop={crop}
              />

            ))}

          </div>

        )}

        {/* Pagination */}

        {!loading &&
          !error &&
          filteredCrops.length > 0 && (

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">

            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => {
                setPage(currentPage - 1)
                window.scrollTo({
                  top: 0,
                  behavior: 'smooth',
                })
              }}
              className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm disabled:opacity-40"
            >

              <ChevronLeft size={17} />

              {text.previous}

            </button>

            <span className="text-sm font-medium text-[#123D2B]">

              {text.page(currentPage, totalPages)}

            </span>

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => {
                setPage(currentPage + 1)
                window.scrollTo({
                  top: 0,
                  behavior: 'smooth',
                })
              }}
              className="flex items-center gap-2 rounded-xl bg-[#123D2B] px-4 py-3 text-sm text-white disabled:opacity-40"
            >

              {text.next}

              <ChevronRight size={17} />

            </button>

          </div>

        )}

        {/* Official data source */}

        <p className="mt-10 text-center text-xs leading-relaxed text-gray-500">

          {text.source}

        </p>

      </div>

    </main>
  )
}