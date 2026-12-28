import { useEffect, useMemo, useState } from 'react'

import {
  CalendarDays,
  CloudRain,
  Sun,
  Activity,
  Search,
  RefreshCw,
  AlertCircle,
  LoaderCircle,
  ChevronLeft,
  ChevronRight,
  Sprout,
  Database,
  X,
} from 'lucide-react'

import { motion } from 'motion/react'

import useSeasons from '../hooks/useSeasons'
import useTranslation from '../hooks/useTranslation'

import SeasonCard from '../components/SeasonCard'
import SeasonCalendar from '../components/SeasonCalendar'

import {
  getSeasonType,
  getSeasonStatus,
  getSeasonDuration,
} from '../utils/seasonUtils'

import {
  seasonTranslations,
  localizeSeasonDate,
} from '../i18n/seasonTranslations'

const PAGE_SIZE = 9

export default function Seasons() {
  const { language } = useTranslation()
  const text = seasonTranslations[language]

  const {
    seasons,
    loading,
    error,
    refresh,
  } = useSeasons()

  const [search, setSearch] = useState('')
  const [type, setType] = useState('all')
  const [status, setStatus] = useState('all')
  const [year, setYear] = useState('all')
  const [sort, setSort] = useState('latest')
  const [page, setPage] = useState(1)

  const [currentTime, setCurrentTime] =
    useState(() => Date.now())

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentTime(Date.now())
    }, 60000)

    return () => window.clearInterval(timer)
  }, [])

  const mahaSeasons = seasons.filter(
    (season) => getSeasonType(season) === 'Maha'
  )

  const yalaSeasons = seasons.filter(
    (season) => getSeasonType(season) === 'Yala'
  )

  const activeSeasons = seasons.filter(
    (season) => getSeasonStatus(season) === 'Active'
  )

  const years = [
    ...new Set(seasons.map((season) => season.year)),
  ].sort((a, b) => b - a)

  const filteredSeasons = useMemo(() => {
    const query = search.trim().toLowerCase()

    return seasons
      .filter((season) => {
        const matchesSearch =
          season.seasonName.toLowerCase().includes(query) ||
          season.code.toLowerCase().includes(query) ||
          String(season.year).includes(query)

        const matchesType =
          type === 'all' ||
          getSeasonType(season) === type

        const matchesStatus =
          status === 'all' ||
          getSeasonStatus(season) === status

        const matchesYear =
          year === 'all' ||
          String(season.year) === year

        return (
          matchesSearch &&
          matchesType &&
          matchesStatus &&
          matchesYear
        )
      })
      .sort((a, b) =>
        sort === 'latest'
          ? Date.parse(b.startDate) -
            Date.parse(a.startDate)
          : Date.parse(a.startDate) -
            Date.parse(b.startDate)
      )
  }, [seasons, search, type, status, year, sort])

  const totalPages = Math.max(
    1,
    Math.ceil(filteredSeasons.length / PAGE_SIZE)
  )

  const currentPage = Math.min(page, totalPages)

  const visibleSeasons = filteredSeasons.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  )

  function resetFilters() {
    setSearch('')
    setType('all')
    setStatus('all')
    setYear('all')
    setSort('latest')
    setPage(1)
  }

  const stats = [
    {
      label: text.totalSeasons,
      value: seasons.length,
      icon: CalendarDays,
    },
    {
      label: text.mahaSeasons,
      value: mahaSeasons.length,
      icon: CloudRain,
    },
    {
      label: text.yalaSeasons,
      value: yalaSeasons.length,
      icon: Sun,
    },
    {
      label: text.activeSeasons,
      value: activeSeasons.length,
      icon: Activity,
    },
  ]

  const selectClass =
    'w-full min-w-0 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#4C956C]'

  return (
    <main className="min-h-screen bg-[#F6F8F2]">

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">

        {/* Page header */}

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-5"
        >

          <div className="min-w-0">

            <p className="mb-3 text-xs font-semibold tracking-wider text-[#4C956C]">
              {text.tagline}
            </p>

            <h1 className="text-4xl font-bold text-[#123D2B] md:text-5xl">
              {text.heading}
            </h1>

            <p className="mt-3 max-w-2xl leading-relaxed text-gray-500">
              {text.description}
            </p>

          </div>

          <button
            type="button"
            onClick={refresh}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-medium hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw
              size={17}
              className={loading ? 'animate-spin' : ''}
            />

            {text.refresh}

          </button>

        </motion.div>

        {/* Loading state */}

        {loading && (
          <div
            role="status"
            className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center"
          >

            <LoaderCircle
              size={42}
              className="animate-spin text-[#4C956C]"
            />

            <p className="text-gray-500">
              {text.loading}
            </p>

          </div>
        )}

        {/* Error state */}

        {!loading && error && (
          <div
            role="alert"
            className="rounded-3xl border border-red-100 bg-white p-12 text-center"
          >

            <AlertCircle
              size={48}
              className="mx-auto text-red-500"
            />

            <h2 className="mt-4 text-xl font-bold">
              {text.error}
            </h2>

            <p className="mt-2 text-gray-500">
              {text.errorDescription}
            </p>

            <button
              type="button"
              onClick={refresh}
              className="mt-5 rounded-xl bg-[#123D2B] px-6 py-3 text-white"
            >
              {text.retry}
            </button>

          </div>
        )}

        {!loading && !error && (
          <>

            {/* Statistics */}

            <section className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

              {stats.map((stat, index) => {
                const Icon = stat.icon

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: index * 0.08,
                      duration: 0.35,
                    }}
                    className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                  >

                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F0E3]">

                      <Icon
                        size={24}
                        className="text-[#4C956C]"
                      />

                    </div>

                    <p className="text-sm text-gray-500">
                      {stat.label}
                    </p>

                    <p className="mt-2 text-4xl font-bold text-[#123D2B]">
                      {stat.value}
                    </p>

                  </motion.div>
                )
              })}

            </section>

            {/* Active season overview */}

            <section className="mb-8 space-y-5">

              {activeSeasons.map((season) => {
                const start = Date.parse(season.startDate)

                const duration =
                  getSeasonDuration(season)

                const elapsed = Math.max(
                  0,
                  Math.min(
                    duration,
                    Math.floor(
                      (currentTime - start) / 86400000
                    ) + 1
                  )
                )

                const progress = duration > 0
                  ? Math.round((elapsed / duration) * 100)
                  : 0

                return (
                  <motion.div
                    key={season.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#123D2B] to-[#286447] p-8 text-white md:p-10"
                  >

                    <Sprout
                      size={250}
                      strokeWidth={0.7}
                      className="pointer-events-none absolute -bottom-10 -right-5 text-white/10"
                    />

                    <div className="relative z-10">

                      <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-[#D9ED92]">

                        <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-[#D9ED92]" />

                        {text.currentSeason}

                      </span>

                      <h2 className="mt-6 text-4xl font-bold md:text-5xl">
                        {season.seasonName}
                      </h2>

                      <p className="mt-3 text-white/70">

                        {localizeSeasonDate(
                          season.startDate,
                          language
                        )}

                        {' — '}

                        {localizeSeasonDate(
                          season.endDate,
                          language
                        )}

                      </p>

                      <div className="mt-8 max-w-2xl">

                        <div className="mb-3 flex justify-between gap-3 text-sm">

                          <span>{text.progress}</span>

                          <span className="font-semibold text-[#D9ED92]">
                            {progress}%
                          </span>

                        </div>

                        <div
                          role="progressbar"
                          aria-label={text.progress}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-valuenow={progress}
                          className="h-3 overflow-hidden rounded-full bg-white/15"
                        >

                          <motion.div
                            initial={{ width: 0 }}
                            animate={{
                              width: `${progress}%`,
                            }}
                            transition={{ duration: 1 }}
                            className="h-full rounded-full bg-[#D9ED92]"
                          />

                        </div>

                        <p className="mt-3 text-sm text-white/60">
                          {text.elapsed(elapsed, duration)}
                        </p>

                      </div>

                    </div>

                  </motion.div>
                )
              })}

              {activeSeasons.length === 0 && (
                <div className="rounded-2xl border border-gray-200 bg-white p-6">

                  <p className="font-semibold">
                    {text.noActive}
                  </p>

                  <p className="mt-2 text-sm text-gray-500">
                    {text.noActiveDescription}
                  </p>

                </div>
              )}

            </section>

            {/* Agricultural calendar */}

            <SeasonCalendar seasons={seasons} />

            {/* Season explorer */}

            <section className="mt-10">

              <h2 className="text-2xl font-bold text-[#123D2B]">
                {text.explorer}
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                {text.explorerDescription}
              </p>

              <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

                <div className="relative mb-4">

                  <Search
                    size={20}
                    className="absolute left-4 top-3.5 text-gray-400"
                  />

                  <input
                    type="search"
                    aria-label={text.search}
                    placeholder={text.searchPlaceholder}
                    value={search}
                    onChange={(event) => {
                      setSearch(event.target.value)
                      setPage(1)
                    }}
                    className="w-full rounded-xl border border-gray-200 py-3 pl-12 pr-4 text-sm outline-none focus:border-[#4C956C]"
                  />

                </div>

                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">

                  <select
                    aria-label={text.seasonType}
                    value={type}
                    onChange={(event) => {
                      setType(event.target.value)
                      setPage(1)
                    }}
                    className={selectClass}
                  >

                    <option value="all">
                      {text.allTypes}
                    </option>

                    <option value="Maha">
                      {text.maha}
                    </option>

                    <option value="Yala">
                      {text.yala}
                    </option>

                  </select>

                  <select
                    aria-label={text.status}
                    value={status}
                    onChange={(event) => {
                      setStatus(event.target.value)
                      setPage(1)
                    }}
                    className={selectClass}
                  >

                    <option value="all">
                      {text.allStatuses}
                    </option>

                    <option value="Active">
                      {text.active}
                    </option>

                    <option value="Upcoming">
                      {text.upcoming}
                    </option>

                    <option value="Completed">
                      {text.completed}
                    </option>

                  </select>

                  <select
                    aria-label={text.year}
                    value={year}
                    onChange={(event) => {
                      setYear(event.target.value)
                      setPage(1)
                    }}
                    className={selectClass}
                  >

                    <option value="all">
                      {text.allYears}
                    </option>

                    {years.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}

                  </select>

                  <select
                    aria-label={text.sort}
                    value={sort}
                    onChange={(event) => {
                      setSort(event.target.value)
                      setPage(1)
                    }}
                    className={selectClass}
                  >

                    <option value="latest">
                      {text.latest}
                    </option>

                    <option value="oldest">
                      {text.oldest}
                    </option>

                  </select>

                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

                  <p
                    aria-live="polite"
                    className="text-sm text-gray-500"
                  >
                    {text.found(filteredSeasons.length)}
                  </p>

                  <button
                    type="button"
                    onClick={resetFilters}
                    className="flex items-center gap-2 text-sm font-medium text-[#4C956C] hover:text-[#123D2B]"
                  >
                    <X size={16} />
                    {text.reset}
                  </button>

                </div>

              </div>

              {/* Season cards */}

              <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">

                {visibleSeasons.map((season) => (
                  <SeasonCard
                    key={season.id}
                    season={season}
                  />
                ))}

              </div>

              {/* Empty state */}

              {filteredSeasons.length === 0 && (
                <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-12 text-center">

                  <CalendarDays
                    size={48}
                    className="mx-auto text-[#4C956C]"
                  />

                  <h3 className="mt-4 text-xl font-semibold">
                    {text.empty}
                  </h3>

                  <p className="mt-2 text-gray-500">
                    {text.emptyDescription}
                  </p>

                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-5 rounded-xl bg-[#123D2B] px-5 py-3 text-sm text-white"
                  >
                    {text.reset}
                  </button>

                </div>
              )}

              {/* Pagination */}

              {filteredSeasons.length > 0 && (
                <div className="mt-8 flex items-center justify-center gap-4">

                  <button
                    type="button"
                    aria-label={text.previous}
                    disabled={currentPage === 1}
                    onClick={() => setPage(currentPage - 1)}
                    className="rounded-xl border border-gray-200 bg-white p-3 hover:bg-gray-50 disabled:opacity-40"
                  >
                    <ChevronLeft size={20} />
                  </button>

                  <span className="text-center text-sm font-medium">
                    {text.page(currentPage, totalPages)}
                  </span>

                  <button
                    type="button"
                    aria-label={text.next}
                    disabled={currentPage === totalPages}
                    onClick={() => setPage(currentPage + 1)}
                    className="rounded-xl border border-gray-200 bg-white p-3 hover:bg-gray-50 disabled:opacity-40"
                  >
                    <ChevronRight size={20} />
                  </button>

                </div>
              )}

            </section>

            {/* Official data source */}

            <div className="mt-10 rounded-2xl bg-[#E8F0E3] p-6">

              <div className="flex items-center gap-3">

                <Database
                  size={20}
                  className="shrink-0 text-[#4C956C]"
                />

                <h3 className="font-semibold text-[#123D2B]">
                  {text.source}
                </h3>

              </div>

              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {text.sourceDescription}
              </p>

              <a
                href="https://apiweb.doa.gov.lk"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm font-semibold text-[#4C956C] underline"
              >
                {text.visitPortal}
              </a>

            </div>

          </>
        )}

      </div>

    </main>
  )
}