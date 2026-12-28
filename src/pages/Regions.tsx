import { useState } from 'react'
import type { ReactNode } from 'react'

import {
  Map,
  MapPin,
  Database,
  Search,
  RefreshCw,
  LoaderCircle,
  AlertCircle,
  ArrowUpDown,
} from 'lucide-react'

import { useGeography } from '../hooks/useGeography'
import useTranslation from '../hooks/useTranslation'

import {
  regionTranslations,
} from '../i18n/regionTranslations'

export default function Regions() {
  const { language } = useTranslation()

  const text = regionTranslations[language]

  const {
    provinces,
    districts,
    loading,
    error,
    refresh,
  } = useGeography()

  const [search, setSearch] = useState('')
  const [selectedProvince, setSelectedProvince] =
    useState('all')
  const [sortOrder, setSortOrder] =
    useState('default')

  const filteredDistricts = districts
    .filter((district) => {
      const query = search.trim().toLowerCase()

      const matchesSearch =
        district.name.toLowerCase().includes(query) ||
        district.provinceDTO.name
          .toLowerCase()
          .includes(query) ||
        district.code.toLowerCase().includes(query)

      const matchesProvince =
        selectedProvince === 'all' ||
        district.provinceDTO.code === selectedProvince

      return matchesSearch && matchesProvince
    })
    .sort((a, b) => {
      if (sortOrder === 'asc') {
        return a.name.localeCompare(b.name)
      }

      if (sortOrder === 'desc') {
        return b.name.localeCompare(a.name)
      }

      return a.id - b.id
    })

  function resetFilters() {
    setSearch('')
    setSelectedProvince('all')
    setSortOrder('default')
  }

  return (
    <main className="min-h-screen bg-[#F6F8F2]">

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">

        {/* Page heading */}

        <div className="flex flex-wrap items-center justify-between gap-6">

          <div className="min-w-0">

            <p className="text-xs font-semibold tracking-widest text-[#4C956C]">
              {text.tagline}
            </p>

            <h1 className="mt-3 break-words text-4xl font-bold text-[#123D2B] md:text-5xl">
              {text.heading}
            </h1>

            <p className="mt-4 max-w-2xl leading-relaxed text-gray-500">
              {text.description}
            </p>

          </div>

          <button
            type="button"
            onClick={refresh}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-[#123D2B]/20 bg-white px-5 py-3 text-sm font-medium transition hover:bg-green-50 disabled:opacity-50"
          >

            <RefreshCw
              size={18}
              className={loading ? 'animate-spin' : ''}
            />

            {text.refresh}

          </button>

        </div>

        {/* Loading state */}

        {loading ? (

          <div
            role="status"
            className="flex min-h-[400px] flex-col items-center justify-center gap-4 px-4 text-center"
          >

            <LoaderCircle
              size={48}
              className="animate-spin text-[#4C956C]"
            />

            <h2 className="text-xl font-semibold text-[#123D2B]">
              {text.loading}
            </h2>

            <p className="text-sm leading-relaxed text-gray-500">
              {text.connecting}
            </p>

          </div>

        ) : error ? (

          /* Error state */

          <div
            role="alert"
            className="mt-10 rounded-2xl border border-red-200 bg-white p-10 text-center"
          >

            <AlertCircle
              size={44}
              className="mx-auto text-red-500"
            />

            <h2 className="mt-4 text-xl font-bold">
              {text.error}
            </h2>

            <p className="mt-3 text-gray-500">
              {text.errorDescription}
            </p>

            <button
              type="button"
              onClick={refresh}
              className="mt-6 rounded-xl bg-[#123D2B] px-6 py-3 text-white transition-colors hover:bg-[#4C956C]"
            >

              {text.retry}

            </button>

          </div>

        ) : (

          <>

            {/* Statistics cards */}

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

              <StatCard
                icon={<Map size={26} />}
                label={text.totalProvinces}
                value={provinces.length}
                apiLabel={text.apiData}
              />

              <StatCard
                icon={<MapPin size={26} />}
                label={text.totalDistricts}
                value={districts.length}
                apiLabel={text.apiData}
              />

              <StatCard
                icon={<Database size={26} />}
                label={text.endpoints}
                value={2}
                apiLabel={text.apiData}
              />

            </div>

            {/* District explorer */}

            <div className="mt-10 rounded-2xl border border-green-900/10 bg-white p-5 shadow-sm md:p-8">

              <h2 className="text-2xl font-bold text-[#123D2B]">

                {text.explorer}

              </h2>

              <p className="mt-2 text-sm leading-relaxed text-gray-500">

                {text.explorerDescription}

              </p>

              {/* Search and filter controls */}

              <div className="mt-6 grid gap-4 lg:grid-cols-3">

                <div className="relative min-w-0">

                  <Search
                    size={19}
                    className="absolute left-4 top-3.5 text-gray-400"
                  />

                  <input
                    type="search"
                    aria-label={text.search}
                    placeholder={text.searchPlaceholder}
                    value={search}
                    onChange={(event) =>
                      setSearch(event.target.value)
                    }
                    className="w-full rounded-xl border border-gray-200 py-3 pl-12 pr-4 outline-none focus:border-[#4C956C]"
                  />

                </div>

                <select
                  aria-label={text.filter}
                  value={selectedProvince}
                  onChange={(event) =>
                    setSelectedProvince(event.target.value)
                  }
                  className="w-full min-w-0 rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#4C956C]"
                >

                  <option value="all">

                    {text.allProvinces}

                  </option>

                  {provinces.map((province) => (

                    <option
                      key={province.id}
                      value={province.code}
                    >

                      {province.name}

                    </option>

                  ))}

                </select>

                <div className="relative min-w-0">

                  <ArrowUpDown
                    size={18}
                    className="absolute left-4 top-3.5 text-gray-400"
                  />

                  <select
                    aria-label={text.sort}
                    value={sortOrder}
                    onChange={(event) =>
                      setSortOrder(event.target.value)
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-12 pr-4 outline-none focus:border-[#4C956C]"
                  >

                    <option value="default">

                      {text.defaultOrder}

                    </option>

                    <option value="asc">

                      {text.ascending}

                    </option>

                    <option value="desc">

                      {text.descending}

                    </option>

                  </select>

                </div>

              </div>

              {/* Results count */}

              <div className="my-5 flex flex-wrap items-center justify-between gap-3">

                <p
                  aria-live="polite"
                  className="text-sm text-gray-500"
                >

                  {text.showing(
                    filteredDistricts.length,
                    districts.length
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

              {/* District table */}

              <div className="overflow-x-auto">

                <table className="w-full min-w-[500px] text-left">

                  <thead className="bg-[#F6F8F2] text-sm text-[#123D2B]">

                    <tr>

                      <th
                        scope="col"
                        className="p-4"
                      >

                        {text.district}

                      </th>

                      <th
                        scope="col"
                        className="p-4"
                      >

                        {text.province}

                      </th>

                      <th
                        scope="col"
                        className="p-4"
                      >

                        {text.districtCode}

                      </th>

                    </tr>

                  </thead>

                  <tbody>

                    {filteredDistricts.map((district) => (

                      <tr
                        key={district.id}
                        className="border-b border-gray-100 transition hover:bg-green-50"
                      >

                        <td className="p-4 font-medium">

                          <div className="flex items-center gap-3">

                            <MapPin
                              size={18}
                              className="shrink-0 text-[#4C956C]"
                            />

                            {district.name}

                          </div>

                        </td>

                        <td className="p-4 text-gray-600">

                          {district.provinceDTO.name}

                        </td>

                        <td className="p-4">

                          <span className="rounded-lg bg-green-50 px-3 py-1 text-sm text-[#123D2B]">

                            {district.code}

                          </span>

                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

              {/* Empty search result */}

              {filteredDistricts.length === 0 && (

                <div className="py-16 text-center">

                  <Search
                    size={40}
                    className="mx-auto text-gray-300"
                  />

                  <h3 className="mt-4 font-semibold">

                    {text.empty}

                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-gray-500">

                    {text.emptyDescription}

                  </p>

                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-5 rounded-xl bg-[#123D2B] px-5 py-2 text-sm text-white"
                  >

                    {text.clear}

                  </button>

                </div>

              )}

            </div>

            {/* Official data attribution */}

            <div className="mt-8 flex items-center gap-3 rounded-xl border border-green-900/10 bg-white p-5">

              <Database
                size={22}
                className="shrink-0 text-[#4C956C]"
              />

              <div>

                <p className="text-sm font-semibold">

                  {text.source}

                </p>

                <p className="mt-1 text-xs leading-relaxed text-gray-500">

                  {text.department}

                </p>

              </div>

            </div>

          </>

        )}

      </section>

    </main>
  )
}

/* Reusable statistics card */

function StatCard({
  icon,
  label,
  value,
  apiLabel,
}: {
  icon: ReactNode
  label: string
  value: number
  apiLabel: string
}) {
  return (

    <div className="rounded-2xl border border-green-900/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

      <div className="flex items-center justify-between gap-3">

        <div className="rounded-xl bg-green-50 p-3 text-[#4C956C]">

          {icon}

        </div>

        <span className="text-xs font-medium text-[#4C956C]">

          {apiLabel}

        </span>

      </div>

      <h3 className="mt-5 text-4xl font-bold text-[#123D2B]">

        {String(value).padStart(2, '0')}

      </h3>

      <p className="mt-2 text-sm leading-relaxed text-gray-500">

        {label}

      </p>

    </div>

  )
}