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
import SeasonCard from '../components/SeasonCard'
import SeasonCalendar from '../components/SeasonCalendar'

import {
  getSeasonType,
  getSeasonStatus,
  formatSeasonDate,
  getSeasonDuration,
} from '../utils/seasonUtils'

const PAGE_SIZE = 9

export default function Seasons() {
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
  const [currentTime, setCurrentTime] = useState(() => Date.now())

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
      label: 'Total Seasons',
      value: seasons.length,
      icon: CalendarDays,
    },
    {
      label: 'Maha Seasons',
      value: mahaSeasons.length,
      icon: CloudRain,
    },
    {
      label: 'Yala Seasons',
      value: yalaSeasons.length,
      icon: Sun,
    },
    {
      label: 'Active Seasons',
      value: activeSeasons.length,
      icon: Activity,
    },
  ]

  const selectClass =
    'w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#4C956C]'

  return (
    <main className="min-h-screen bg-[#F6F8F2]">

      <div className="mx-auto max-w-7xl px-6 py-10">

        {/* Page header */}

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-5"
        >

          <div>

            <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#4C956C]">
              AGRICULTURAL INTELLIGENCE
            </p>

            <h1 className="text-4xl font-bold text-[#123D2B] md:text-5xl">
              Seasonal Intelligence
            </h1>

            <p className="mt-3 text-gray-500">
              Explore Sri Lanka's agricultural seasons,
              cultivation periods and annual calendar.
            </p>

          </div>

          <button
            onClick={refresh}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-medium hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw
              size={17}
              className={loading ? 'animate-spin' : ''}
            />

            Refresh Data
          </button>

        </motion.div>

        {/* Loading state */}

        {loading && (
          <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4">

            <LoaderCircle
              size={42}
              className="animate-spin text-[#4C956C]"
            />

            <p className="text-gray-500">
              Loading agricultural seasons...
            </p>

          </div>
        )}

        {/* Error state */}

        {!loading && error && (
          <div className="rounded-3xl border border-red-100 bg-white p-12 text-center">

            <AlertCircle
              size={48}
              className="mx-auto text-red-500"
            />

            <h2 className="mt-4 text-xl font-bold">
              Unable to load seasons
            </h2>

            <p className="mt-2 text-gray-500">
              {error}
            </p>

            <button
              onClick={refresh}
              className="mt-5 rounded-xl bg-[#123D2B] px-6 py-3 text-white"
            >
              Try Again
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
                    key={stat.label}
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

                const progress = Math.round(
                  (elapsed / duration) * 100
                )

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

                        <span className="h-2 w-2 animate-pulse rounded-full bg-[#D9ED92]" />

                        CURRENT AGRICULTURAL SEASON

                      </span>

                      <h2 className="mt-6 text-4xl font-bold md:text-5xl">
                        {season.seasonName}
                      </h2>

                      <p className="mt-3 text-white/70">
                        {formatSeasonDate(season.startDate)}
                        {' — '}
                        {formatSeasonDate(season.endDate)}
                      </p>

                      <div className="mt-8 max-w-2xl">

                        <div className="mb-3 flex justify-between text-sm">

                          <span>Season Progress</span>

                          <span className="font-semibold text-[#D9ED92]">
                            {progress}%
                          </span>

                        </div>

                        <div className="h-3 overflow-hidden rounded-full bg-white/15">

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
                          {elapsed} of {duration} days elapsed
                        </p>

                      </div>

                    </div>

                  </motion.div>
                )
              })}

              {activeSeasons.length === 0 && (
                <div className="rounded-2xl border border-gray-200 bg-white p-6">

                  <p className="font-semibold">
                    No active agricultural season
                  </p>

                  <p className="mt-2 text-sm text-gray-500">
                    No season in the available API records
                    covers today's date.
                  </p>

                </div>
              )}

            </section>

            {/* Calendar */}

            <SeasonCalendar seasons={seasons} />

            {/* Season explorer */}

            <section className="mt-10">

              <h2 className="text-2xl font-bold text-[#123D2B]">
                Explore Agricultural Seasons
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Search, filter and compare seasonal records.
              </p>

              {/* Search and filters */}

              <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

                <div className="relative mb-4">

                  <Search
                    size={20}
                    className="absolute left-4 top-3.5 text-gray-400"
                  />

                  <input
                    type="search"
                    aria-label="Search seasons"
                    placeholder="Search by season name, code or year..."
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
                    aria-label="Season type"
                    value={type}
                    onChange={(event) => {
                      setType(event.target.value)
                      setPage(1)
                    }}
                    className={selectClass}
                  >
                    <option value="all">All Season Types</option>
                    <option value="Maha">Maha</option>
                    <option value="Yala">Yala</option>
                  </select>

                  <select
                    aria-label="Season status"
                    value={status}
                    onChange={(event) => {
                      setStatus(event.target.value)
                      setPage(1)
                    }}
                    className={selectClass}
                  >
                    <option value="all">All Statuses</option>
                    <option value="Active">Active</option>
                    <option value="Upcoming">Upcoming</option>
                    <option value="Completed">Completed</option>
                  </select>

                  <select
                    aria-label="Starting year"
                    value={year}
                    onChange={(event) => {
                      setYear(event.target.value)
                      setPage(1)
                    }}
                    className={selectClass}
                  >
                    <option value="all">All Years</option>

                    {years.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}

                  </select>

                  <select
                    aria-label="Sort seasons"
                    value={sort}
                    onChange={(event) => {
                      setSort(event.target.value)
                      setPage(1)
                    }}
                    className={selectClass}
                  >
                    <option value="latest">
                      Latest Year First
                    </option>

                    <option value="oldest">
                      Oldest Year First
                    </option>
                  </select>

                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

                  <p className="text-sm text-gray-500">
                    {filteredSeasons.length} seasons found
                  </p>

                  <button
                    onClick={resetFilters}
                    className="flex items-center gap-2 text-sm font-medium text-[#4C956C] hover:text-[#123D2B]"
                  >
                    <X size={16} />
                    Reset Filters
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
                    No seasons found
                  </h3>

                  <p className="mt-2 text-gray-500">
                    Try changing your search or filters.
                  </p>

                  <button
                    onClick={resetFilters}
                    className="mt-5 rounded-xl bg-[#123D2B] px-5 py-3 text-sm text-white"
                  >
                    Reset Filters
                  </button>

                </div>
              )}

              {/* Pagination */}

              {filteredSeasons.length > 0 && (
                <div className="mt-8 flex items-center justify-center gap-4">

                  <button
                    aria-label="Previous page"
                    disabled={currentPage === 1}
                    onClick={() => setPage(currentPage - 1)}
                    className="rounded-xl border border-gray-200 bg-white p-3 hover:bg-gray-50 disabled:opacity-40"
                  >
                    <ChevronLeft size={20} />
                  </button>

                  <span className="text-sm font-medium">
                    Page {currentPage} of {totalPages}
                  </span>

                  <button
                    aria-label="Next page"
                    disabled={currentPage === totalPages}
                    onClick={() => setPage(currentPage + 1)}
                    className="rounded-xl border border-gray-200 bg-white p-3 hover:bg-gray-50 disabled:opacity-40"
                  >
                    <ChevronRight size={20} />
                  </button>

                </div>
              )}

            </section>

            {/* Official source */}

            <div className="mt-10 rounded-2xl bg-[#E8F0E3] p-6">

              <div className="flex items-center gap-3">

                <Database
                  size={20}
                  className="text-[#4C956C]"
                />

                <h3 className="font-semibold text-[#123D2B]">
                  Official Agricultural Data
                </h3>

              </div>

              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                Season records are retrieved from the
                Department of Agriculture, Sri Lanka,
                through the CROPIX API. Active season
                status and progress are calculated using
                the supplied start and end dates.
                These records are not crop-specific
                planting recommendations.
              </p>

              <a
                href="https://apiweb.doa.gov.lk"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm font-semibold text-[#4C956C] underline"
              >
                Visit Official API Portal
              </a>

            </div>

          </>
        )}

      </div>

    </main>
  )
}
