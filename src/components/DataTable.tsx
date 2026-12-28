import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Database,
} from 'lucide-react'

import type {
  DataRow,
  DataColumn,
  SortDirection,
} from '../types/explorer'

import useTranslation from '../hooks/useTranslation'

import {
  explorerTranslations,
} from '../i18n/explorerTranslations'

import {
  localizeColumnLabel,
} from '../i18n/explorerLabels'

import {
  localizeSeasonStatus,
  localizeSeasonType,
} from '../i18n/seasonTranslations'

interface DataTableProps {
  columns: DataColumn[]
  rows: DataRow[]
  sortKey: string
  sortDirection: SortDirection
  onSort: (key: string) => void
  offset: number
}

export default function DataTable({
  columns,
  rows,
  sortKey,
  sortDirection,
  onSort,
  offset,
}: DataTableProps) {
  const { language } = useTranslation()

  const text = explorerTranslations[language]

  const isSeasonDataset = columns.some(
    (column) => column.label === 'Season Type'
  )

  if (rows.length === 0) {
    return (
      <div className="px-4 py-16 text-center">

        <Database
          size={45}
          className="mx-auto text-[#4C956C]"
        />

        <h3 className="mt-4 text-lg font-bold">
          {text.noRecords}
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          {text.noRecordsDescription}
        </p>

      </div>
    )
  }

  return (
    <div className="overflow-x-auto">

      <table className="w-full border-collapse text-left">

        <thead className="bg-[#F6F8F2]">

          <tr>

            <th
              scope="col"
              className="px-5 py-4 text-xs font-semibold text-gray-500"
            >
              #
            </th>

            {columns.map((column) => {
              const active = sortKey === column.key

              const Icon = active
                ? sortDirection === 'asc'
                  ? ArrowUp
                  : ArrowDown
                : ArrowUpDown

              const label = localizeColumnLabel(
                column.label,
                language
              )

              return (
                <th
                  key={column.key}
                  scope="col"
                  aria-sort={
                    active
                      ? sortDirection === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : 'none'
                  }
                  className="whitespace-nowrap px-5 py-4"
                >

                  <button
                    type="button"
                    aria-label={`${text.sort}: ${label}`}
                    onClick={() => onSort(column.key)}
                    className="flex items-center gap-2 text-xs font-semibold text-gray-600 hover:text-[#123D2B]"
                  >

                    {label}

                    <Icon
                      size={14}
                      className={
                        active
                          ? 'text-[#4C956C]'
                          : 'text-gray-400'
                      }
                    />

                  </button>

                </th>
              )
            })}

          </tr>

        </thead>

        <tbody className="divide-y divide-gray-100">

          {rows.map((row, index) => (
            <tr
              key={`${row.id}-${offset + index}`}
              className="transition-colors hover:bg-[#F6F8F2]"
            >

              <td className="px-5 py-4 text-xs text-gray-400">
                {offset + index + 1}
              </td>

              {columns.map((column) => {
                const value = row[column.key]

                const missing =
                  value === null ||
                  value === undefined ||
                  (
                    typeof value === 'string' &&
                    value.trim() === ''
                  )

                return (
                  <td
                    key={column.key}
                    className="whitespace-nowrap px-5 py-4 text-sm"
                  >

                    {missing ? (

                      <span className="text-xs italic text-gray-500">
                        {text.notAvailable}
                      </span>

                    ) : column.key === 'status' ? (

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          value === 'Active'
                            ? 'bg-green-100 text-green-700'
                            : value === 'Upcoming'
                              ? 'bg-amber-100 text-amber-700'
                              : 'bg-gray-100 text-gray-600'
                        }`}
                      >

                        {localizeSeasonStatus(
                          String(value),
                          language
                        )}

                      </span>

                    ) : column.key === 'code' ? (

                      <span className="rounded-md bg-[#E8F0E3] px-2 py-1 font-mono text-xs text-[#123D2B]">
                        {String(value)}
                      </span>

                    ) : isSeasonDataset &&
                        column.key === 'type' ? (

                      <span className="text-gray-700">

                        {value === 'Other'
                          ? {
                              en: 'Other',
                              si: 'වෙනත්',
                              ta: 'ஏனையவை',
                            }[language]
                          : localizeSeasonType(
                              String(value),
                              language
                            )}

                      </span>

                    ) : (

                      <span className="text-gray-700">
                        {String(value)}
                      </span>

                    )}

                  </td>
                )
              })}

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  )
}