import { useState } from 'react'

import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

import type { Season } from '../types/season'

import {
  getSeasonType,
  formatSeasonDate,
} from '../utils/seasonUtils'

interface SeasonCalendarProps {
  seasons: Season[]
}

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr',
  'May', 'Jun', 'Jul', 'Aug',
  'Sep', 'Oct', 'Nov', 'Dec',
]

export default function SeasonCalendar({
  seasons,
}: SeasonCalendarProps) {
  const [year, setYear] = useState(
    new Date().getFullYear()
  )

  const yearStart = Date.UTC(year, 0, 1)
  const yearEnd = Date.UTC(year + 1, 0, 1)
  const yearDuration = yearEnd - yearStart

  const visibleSeasons = seasons
    .filter((season) => {
      const start = Date.parse(season.startDate)
      const end = Date.parse(season.endDate)

      return start < yearEnd && end >= yearStart
    })
    .sort(
      (a, b) =>
        Date.parse(a.startDate) -
        Date.parse(b.startDate)
    )

  const minYear = seasons.length
    ? Math.min(
        ...seasons.map((season) =>
          new Date(season.startDate).getUTCFullYear()
        )
      )
    : year

  const maxYear = seasons.length
    ? Math.max(
        ...seasons.map((season) =>
          new Date(season.endDate).getUTCFullYear()
        )
      )
    : year

  return (
    <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">

      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-[#E8F0E3] p-3">
            <CalendarDays
              size={24}
              className="text-[#4C956C]"
            />
          </div>

          <div>
            <h2 className="text-xl font-bold">
              Agricultural Calendar
            </h2>

            <p className="text-sm text-gray-500">
              Explore annual cultivation seasons
            </p>
          </div>

        </div>

        <div className="flex items-center gap-4 rounded-xl border border-gray-200 px-3 py-2">

          <button
            aria-label="Previous year"
            disabled={year <= minYear}
            onClick={() => setYear(year - 1)}
            className="rounded-lg p-2 hover:bg-gray-100 disabled:opacity-30"
          >
            <ChevronLeft size={20} />
          </button>

          <span className="font-bold text-[#123D2B]">
            {year}
          </span>

          <button
            aria-label="Next year"
            disabled={year >= maxYear}
            onClick={() => setYear(year + 1)}
            className="rounded-lg p-2 hover:bg-gray-100 disabled:opacity-30"
          >
            <ChevronRight size={20} />
          </button>

        </div>

      </div>

      <div className="overflow-x-auto">

        <div className="min-w-[760px]">

          <div className="mb-4 flex">

            <div className="w-36 shrink-0" />

            <div className="relative h-8 flex-1">

              {MONTHS.map((month, index) => {
                const left =
                  ((Date.UTC(year, index, 1) - yearStart) /
                    yearDuration) * 100

                const width =
                  ((Date.UTC(year, index + 1, 1) -
                    Date.UTC(year, index, 1)) /
                    yearDuration) * 100

                return (
                  <div
                    key={month}
                    style={{
                      left: `${left}%`,
                      width: `${width}%`,
                    }}
                    className="absolute text-center text-xs font-medium text-gray-500"
                  >
                    {month}
                  </div>
                )
              })}

            </div>

          </div>

          <div className="space-y-5">

            {visibleSeasons.map((season) => {
              const start = Math.max(
                Date.parse(season.startDate),
                yearStart
              )

              const end = Math.min(
                Date.parse(season.endDate) + 86400000,
                yearEnd
              )

              const left =
                ((start - yearStart) / yearDuration) * 100

              const width =
                ((end - start) / yearDuration) * 100

              const type = getSeasonType(season)

              return (
                <div
                  key={season.id}
                  className="flex items-center"
                >

                  <div className="w-36 shrink-0 pr-3">

                    <p className="text-sm font-semibold">
                      {season.seasonName}
                    </p>

                    <p className="text-xs text-gray-500">
                      {type}
                    </p>

                  </div>

                  <div className="relative h-12 flex-1 overflow-hidden rounded-lg bg-[#F6F8F2]">

                    {MONTHS.map((month, index) => (
                      <div
                        key={month}
                        style={{
                          left: `${
                            ((Date.UTC(year, index, 1) -
                              yearStart) /
                              yearDuration) * 100
                          }%`,
                        }}
                        className="absolute inset-y-0 border-l border-gray-200"
                      />
                    ))}

                    <div
                      title={`${formatSeasonDate(season.startDate)} — ${formatSeasonDate(season.endDate)}`}
                      style={{
                        left: `${left}%`,
                        width: `${width}%`,
                      }}
                      className={`absolute top-1 flex h-10 items-center justify-center overflow-hidden rounded-lg px-2 text-xs font-semibold ${
                        type === 'Maha'
                          ? 'bg-[#4C956C] text-white'
                          : 'bg-[#E7B75B] text-[#123D2B]'
                      }`}
                    >
                      <span className="truncate">
                        {season.seasonName}
                      </span>
                    </div>

                  </div>

                </div>
              )
            })}

            {visibleSeasons.length === 0 && (
              <p className="py-8 text-center text-gray-500">
                No agricultural seasons available for {year}.
              </p>
            )}

          </div>

        </div>

      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-6 border-t border-gray-100 pt-5">

        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded bg-[#4C956C]" />
          <span className="text-sm text-gray-600">
            Maha Season
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded bg-[#E7B75B]" />
          <span className="text-sm text-gray-600">
            Yala Season
          </span>
        </div>

      </div>

    </section>
  )
}