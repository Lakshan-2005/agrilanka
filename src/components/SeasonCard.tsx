import {
  CalendarDays,
  CloudRain,
  Sun,
  Clock3,
} from 'lucide-react'

import type { Season } from '../types/season'

import {
  getSeasonType,
  getSeasonStatus,
  formatSeasonDate,
  getSeasonDuration,
} from '../utils/seasonUtils'

interface SeasonCardProps {
  season: Season
}

export default function SeasonCard({
  season,
}: SeasonCardProps) {
  const type = getSeasonType(season)
  const status = getSeasonStatus(season)
  const Icon = type === 'Maha' ? CloudRain : Sun

  const statusStyle =
    status === 'Active'
      ? 'bg-green-100 text-green-700'
      : status === 'Upcoming'
        ? 'bg-amber-100 text-amber-700'
        : 'bg-gray-100 text-gray-600'

  return (
    <article className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      <div className="mb-5 flex items-center justify-between">

        <div
          className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
            type === 'Maha'
              ? 'bg-[#E8F0E3] text-[#4C956C]'
              : 'bg-[#FFF3D6] text-[#B88724]'
          }`}
        >
          <Icon size={28} />
        </div>

        <span
          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyle}`}
        >
          {status}
        </span>

      </div>

      <p className="text-xs font-semibold tracking-wider text-[#4C956C]">
        {season.code}
      </p>

      <h3 className="mt-2 text-2xl font-bold text-[#123D2B]">
        {season.seasonName}
      </h3>

      <p className="mt-1 text-sm text-gray-500">
        {type} Agricultural Season
      </p>

      <div className="my-5 border-t border-gray-100" />

      <div className="space-y-4">

        <div className="flex items-center gap-3">

          <CalendarDays
            size={19}
            className="shrink-0 text-[#4C956C]"
          />

          <div>
            <p className="text-xs text-gray-500">
              Start Date
            </p>

            <p className="text-sm font-semibold">
              {formatSeasonDate(season.startDate)}
            </p>
          </div>

        </div>

        <div className="flex items-center gap-3">

          <CalendarDays
            size={19}
            className="shrink-0 text-[#4C956C]"
          />

          <div>
            <p className="text-xs text-gray-500">
              End Date
            </p>

            <p className="text-sm font-semibold">
              {formatSeasonDate(season.endDate)}
            </p>
          </div>

        </div>

        <div className="flex items-center gap-3">

          <Clock3
            size={19}
            className="shrink-0 text-[#4C956C]"
          />

          <div>
            <p className="text-xs text-gray-500">
              Season Duration
            </p>

            <p className="text-sm font-semibold">
              {getSeasonDuration(season)} days
            </p>
          </div>

        </div>

      </div>

    </article>
  )
}